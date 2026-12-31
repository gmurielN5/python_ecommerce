import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from decimal import Decimal
from io import StringIO
from tempfile import TemporaryDirectory
from unittest.mock import patch

import cloudinary
from cloudinary.exceptions import NotFound
from django.conf import settings
from django.contrib.auth.models import User
from django.core.files.base import ContentFile
from django.core.files.storage import default_storage
from django.core.management import call_command
from django.db import connection
from django.test import (
    SimpleTestCase, TransactionTestCase, override_settings,
    skipUnlessDBFeature)
from rest_framework.test import APITestCase

from base.models import Order, Product, Review
from base.storage import CloudinaryStorage
from base.views.order_views import InvalidOrder, createOrder


def make_user(email, **extra):
    return User.objects.create_user(
        username=email, email=email, **extra)


class UserPermissionTests(APITestCase):
    def setUp(self):
        self.user = make_user('user@example.com')
        self.other = make_user('other@example.com')
        self.admin = make_user('admin@example.com', is_staff=True)

    def update(self, target, is_admin):
        return self.client.put(
            f'/api/users/update/{target.id}/',
            {'name': 'Changed', 'username': target.email, 'isAdmin': is_admin},
            format='json')

    def test_user_cannot_make_themselves_admin(self):
        self.client.force_authenticate(self.user)
        self.assertEqual(self.update(self.user, True).status_code, 403)
        self.user.refresh_from_db()
        self.assertFalse(self.user.is_staff)

    def test_user_cannot_edit_someone_else(self):
        self.client.force_authenticate(self.user)
        self.assertEqual(self.update(self.other, False).status_code, 403)
        self.other.refresh_from_db()
        self.assertEqual(self.other.first_name, '')

    def test_admin_can_edit_users(self):
        self.client.force_authenticate(self.admin)
        self.assertEqual(self.update(self.user, True).status_code, 200)
        self.user.refresh_from_db()
        self.assertTrue(self.user.is_staff)


class ProductListTests(APITestCase):
    def setUp(self):
        Product.objects.create(name='Hydrating serum', category='Hydrate')
        Product.objects.create(name='Cleanser', category='Hydrate')
        Product.objects.create(name='Night serum', category='Body')

    def names(self, **params):
        response = self.client.get('/api/products/', params)
        return sorted(item['name'] for item in response.data['products'])

    def test_all_products_without_filters(self):
        self.assertEqual(len(self.names()), 3)

    def test_filter_by_category_ignores_case(self):
        self.assertEqual(
            self.names(category='hydrate'), ['Cleanser', 'Hydrating serum'])

    def test_category_and_keyword_combine(self):
        self.assertEqual(
            self.names(category='Hydrate', keyword='serum'),
            ['Hydrating serum'])

    def test_unknown_category_is_empty(self):
        self.assertEqual(self.names(category='Metal'), [])


class ReviewTests(APITestCase):
    def setUp(self):
        self.product = Product.objects.create(name='Serum')
        self.client.force_authenticate(make_user('user@example.com'))
        self.url = f'/api/products/{self.product._id}/reviews/'

    def test_review_returns_the_updated_product(self):
        response = self.client.post(
            self.url, {'rating': 4, 'comment': 'Good'}, format='json')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data['_id'], self.product._id)
        self.assertEqual(response.data['numReviews'], 1)
        self.assertEqual(response.data['reviews'][0]['comment'], 'Good')

    def test_second_review_is_rejected(self):
        review = {'rating': 4, 'comment': 'Good'}
        self.client.post(self.url, review, format='json')
        response = self.client.post(self.url, review, format='json')
        self.assertEqual(response.status_code, 400)
        self.assertEqual(Review.objects.count(), 1)


class SeedDemoTests(APITestCase):
    def setUp(self):
        media = TemporaryDirectory()
        self.addCleanup(media.cleanup)
        settings_override = override_settings(MEDIA_ROOT=media.name)
        settings_override.enable()
        self.addCleanup(settings_override.disable)

    def seed(self, **options):
        call_command('seed_demo', stdout=StringIO(), **options)

    def test_running_twice_changes_nothing(self):
        self.seed()
        products = list(Product.objects.order_by('_id').values(
            '_id', 'name', 'rating', 'numReviews'))
        self.assertEqual(len(products), 8)
        self.seed()
        self.assertEqual(products, list(
            Product.objects.order_by('_id').values(
                '_id', 'name', 'rating', 'numReviews')))
        for product in Product.objects.all():
            self.assertTrue(default_storage.exists(product.image.name))

    def test_customer_reviews_are_kept(self):
        self.seed()
        product = Product.objects.first()
        before = product.numReviews
        Review.objects.create(
            product=product, user=make_user('user@example.com'), rating=1)
        self.seed()
        product.refresh_from_db()
        self.assertEqual(product.numReviews, before + 1)

    def test_other_products_only_go_with_replace(self):
        Product.objects.create(name='Old product')
        self.seed()
        self.assertEqual(Product.objects.count(), 9)
        self.seed(replace=True)
        self.assertEqual(Product.objects.count(), 8)

    def test_if_empty_leaves_an_existing_shop_alone(self):
        self.seed(if_empty=True)
        self.assertEqual(Product.objects.count(), 8)
        Product.objects.update(countInStock=1)
        self.seed(if_empty=True)
        self.assertFalse(Product.objects.exclude(countInStock=1).exists())


class CloudinaryStorageTests(SimpleTestCase):
    def setUp(self):
        cloudinary.config(cloud_name='demo', api_key='key', api_secret='secret')
        self.addCleanup(cloudinary.reset_config)
        self.storage = CloudinaryStorage()

    def test_url_is_a_public_https_address(self):
        url = self.storage.url('candle.jpg')
        self.assertTrue(url.startswith('https://res.cloudinary.com/demo/'), url)
        self.assertTrue(url.endswith('/elem/candle-jpg'), url)

    @patch('cloudinary.uploader.upload')
    @patch('cloudinary.api.resource', side_effect=NotFound)
    def test_save_keeps_the_name(self, _, upload):
        name = self.storage.save('candle.jpg', ContentFile(b'image'))
        self.assertEqual(name, 'candle.jpg')
        self.assertEqual(upload.call_args.kwargs['public_id'], 'elem/candle-jpg')

    @patch('cloudinary.uploader.upload')
    @patch('cloudinary.api.resource', side_effect=[{}, NotFound])
    def test_save_never_replaces_another_image(self, *_):
        name = self.storage.save('candle.jpg', ContentFile(b'image'))
        self.assertNotEqual(name, 'candle.jpg')


class PayOrderTests(APITestCase):
    def setUp(self):
        self.user = make_user('user@example.com')
        self.admin = make_user('admin@example.com', is_staff=True)
        self.order = Order.objects.create(user=self.user)
        self.url = f'/api/orders/{self.order._id}/pay/'

    def test_customer_cannot_mark_order_paid(self):
        self.client.force_authenticate(self.user)
        self.assertEqual(self.client.put(self.url).status_code, 403)
        self.order.refresh_from_db()
        self.assertFalse(self.order.isPaid)

    def test_admin_can_mark_order_paid(self):
        self.client.force_authenticate(self.admin)
        response = self.client.put(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data['isPaid'])  # the client displays it
        self.order.refresh_from_db()
        self.assertTrue(self.order.isPaid)
        self.assertIsNotNone(self.order.paidAt)


class DeliverOrderTests(APITestCase):
    def setUp(self):
        self.user = make_user('user@example.com')
        self.admin = make_user('admin@example.com', is_staff=True)
        order = Order.objects.create(user=self.user)
        self.url = f'/api/orders/{order._id}/deliver/'

    def test_customer_cannot_mark_order_delivered(self):
        self.client.force_authenticate(self.user)
        self.assertEqual(self.client.put(self.url).status_code, 403)

    def test_admin_gets_the_delivered_order_back(self):
        self.client.force_authenticate(self.admin)
        response = self.client.put(self.url)
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data['isDelivered'])
        self.assertIsNotNone(response.data['deliveredAt'])


class CreateOrderTests(APITestCase):
    def setUp(self):
        self.client.force_authenticate(make_user('user@example.com'))
        self.product = Product.objects.create(
            name='Serum', price=Decimal('20.00'), countInStock=10)
        self.scarce = Product.objects.create(
            name='Candle', price=Decimal('5.00'), countInStock=1)

    def item(self, product, quantity, **extra):
        return {'_id': product._id, 'quantity': quantity, **extra}

    def place(self, items, **extra):
        return self.client.post('/api/orders/add/', {
            'orderItems': items,
            'paymentMethod': 'PayPal',
            'shippingAddress': {'address': '1 Street', 'city': 'London',
                                'postalCode': 'N1', 'country': 'UK'},
            **extra,
        }, format='json')

    def assertRejected(self, response):
        self.assertEqual(response.status_code, 400)
        self.assertIsInstance(response.data, str)  # the client displays it
        self.assertEqual(Order.objects.count(), 0)
        self.product.refresh_from_db()
        self.assertEqual(self.product.countInStock, 10)

    def test_prices_from_the_browser_are_ignored(self):
        response = self.place(
            [self.item(self.product, 2, price='0.01')],
            taxPrice=0, shippingPrice=0, totalPrice='0.01')
        self.assertEqual(response.status_code, 200)
        order = Order.objects.get()
        self.assertEqual(order.taxPrice, Decimal('3.28'))
        self.assertEqual(order.shippingPrice, Decimal('10.00'))
        self.assertEqual(order.totalPrice, Decimal('53.28'))
        self.assertEqual(order.orderitem_set.get().price, Decimal('20.00'))
        self.product.refresh_from_db()
        self.assertEqual(self.product.countInStock, 8)

    def test_free_shipping_only_above_100(self):
        self.assertEqual(
            self.place([self.item(self.product, 5)]).data['shippingPrice'],
            '10.00')
        self.product.countInStock = 10
        self.product.save()
        self.assertEqual(
            self.place([self.item(self.product, 6)]).data['shippingPrice'],
            '0.00')

    def test_insufficient_stock_rejects_the_whole_order(self):
        self.assertRejected(self.place(
            [self.item(self.product, 1), self.item(self.scarce, 2)]))

    def test_repeated_lines_cannot_bypass_the_stock_check(self):
        self.assertRejected(self.place(
            [self.item(self.scarce, 1), self.item(self.scarce, 1)]))

    def test_invalid_quantities_are_rejected(self):
        for quantity in (0, -5, 1.5, 'abc', None, True):
            with self.subTest(quantity=quantity):
                self.assertRejected(
                    self.place([self.item(self.product, quantity)]))

    def test_malformed_orders_are_rejected(self):
        self.assertRejected(self.place([]))
        self.assertRejected(self.place(['nonsense']))
        self.assertRejected(self.place([{'_id': 99999, 'quantity': 1}]))
        self.assertRejected(self.place(
            [self.item(self.product, 1)], shippingAddress=None))
        self.assertRejected(self.place(
            [self.item(self.product, 1)], paymentMethod=''))


@skipUnlessDBFeature('has_select_for_update')
class SimultaneousOrderTests(TransactionTestCase):
    """Needs real row locks, so it's skipped on SQLite and runs in CI."""

    def test_last_item_is_only_sold_once(self):
        user = make_user('user@example.com')
        product = Product.objects.create(
            name='Candle', price=Decimal('5.00'), countInStock=1)
        data = {
            'orderItems': [{'_id': product._id, 'quantity': 1}],
            'paymentMethod': 'PayPal',
            'shippingAddress': {},
        }
        create = Order.objects.create

        def slow_create(**kwargs):
            # Pause between the stock check and the stock update
            time.sleep(0.3)
            return create(**kwargs)

        def buy(_):
            try:
                createOrder(user, data)
                return 'sold'
            except InvalidOrder:
                return 'rejected'
            finally:
                connection.close()

        with patch.object(Order.objects, 'create', slow_create):
            with ThreadPoolExecutor(4) as pool:
                results = list(pool.map(buy, range(4)))

        self.assertEqual(sorted(results), ['rejected'] * 3 + ['sold'])
        product.refresh_from_db()
        self.assertEqual(product.countInStock, 0)


class SettingsTests(SimpleTestCase):
    def load(self, name='DEBUG', **env):
        clean = {k: v for k, v in os.environ.items()
                 if k not in ('DEBUG', 'DJANGO_SECRET_KEY')}
        return subprocess.run(
            [sys.executable, '-c',
             f'from backend import settings; print(settings.{name})'],
            cwd=settings.BASE_DIR, env={**clean, **env},
            capture_output=True, text=True)

    def test_debug_is_off_by_default(self):
        self.assertEqual(
            self.load(DJANGO_SECRET_KEY='x' * 50).stdout.strip(), 'False')

    def test_debug_can_be_enabled(self):
        self.assertEqual(self.load(DEBUG='1').stdout.strip(), 'True')

    def test_secret_key_is_required_without_debug(self):
        result = self.load()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('DJANGO_SECRET_KEY', result.stderr)

    def test_database_url_replaces_the_postgres_settings(self):
        result = self.load(
            name="DATABASES['default']['HOST']", DEBUG='1',
            DATABASE_URL='postgresql://user:pw@db.example.com/shop?sslmode=require')
        self.assertEqual(result.stdout.strip(), 'db.example.com')

    def test_render_hostname_is_allowed(self):
        result = self.load(
            name='ALLOWED_HOSTS', DEBUG='1',
            RENDER_EXTERNAL_HOSTNAME='shop.onrender.com')
        self.assertIn('shop.onrender.com', result.stdout)
