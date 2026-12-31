from decimal import Decimal
from pathlib import Path

from django.core.files import File
from django.core.files.storage import default_storage
from django.core.management.base import BaseCommand
from django.db import transaction

from base.models import Product, Review

IMAGES = Path(__file__).resolve().parents[2] / 'demo_images'

PRODUCTS = [
    {
        'name': 'Tide hydrating serum', 'category': 'Hydrate', 'image': 'tide.jpg',
        'price': '38.00', 'stock': 24,
        'description': 'A light hyaluronic serum that sinks in fast and keeps '
                       'skin comfortable all day. Press in two drops, morning '
                       'and night. 30 ml.',
        'reviews': [
            ('Amara', 5, 'Sinks in within a minute and sits well under sunscreen.'),
            ('Jonas', 5, 'My skin stopped feeling tight by the afternoon.'),
        ],
    },
    {
        'name': 'Ember smoked amber candle', 'category': 'Home', 'image': 'ember.jpg',
        'price': '42.00', 'stock': 12,
        'description': 'Amber, cedar and a little woodsmoke in slow-burning soy '
                       'wax. Fills a living room in about twenty minutes. 220 g, '
                       'around 45 hours.',
        'reviews': [
            ('Priya', 5, 'Smells like the evening after a bonfire.'),
            ('Tom', 4, 'Lovely scent, and the glass is great for pens afterwards.'),
        ],
    },
    {
        'name': 'Clay purifying mask', 'category': 'Cleanse', 'image': 'clay.jpg',
        'price': '32.00', 'stock': 18,
        'description': 'Green clay and oat, blended so it never dries to a crack. '
                       'Ten minutes, once or twice a week. 120 ml.',
        'reviews': [
            ('Elise', 4, 'Clears my nose without stripping the rest of my face.'),
            ('Marcus', 5, 'The only clay mask I have finished.'),
        ],
    },
    {
        'name': 'Drift room mist', 'category': 'Home', 'image': 'drift.jpg',
        'price': '28.00', 'stock': 30,
        'description': 'White tea, linen and cold morning air. Three sprays freshen '
                       'a room; one is enough for a pillow. 100 ml.',
        'reviews': [
            ('Noor', 4, 'Fresh without smelling like laundry.'),
            ('Sam', 4, 'I spray the hallway before guests arrive.'),
        ],
    },
    {
        'name': 'Cloud barrier cream', 'category': 'Hydrate', 'image': 'cloud.jpg',
        'price': '44.00', 'stock': 3,
        'description': 'A whipped ceramide cream that feels like very little and '
                       'holds on through wind and heating. 50 ml.',
        'reviews': [
            ('Ingrid', 5, 'Survived a week of skiing with this.'),
            ('Leo', 4, 'Rich, but not greasy. A small amount goes far.'),
        ],
    },
    {
        'name': 'Rain gentle cleanser', 'category': 'Cleanse', 'image': 'rain.jpg',
        'price': '24.00', 'stock': 40,
        'description': 'A low-foam gel that takes off sunscreen and city dust, then '
                       'rinses clean. Fragrance free. 200 ml.',
        'reviews': [('Chloe', 4, 'Does its job and does not sting my eyes.')],
    },
    {
        'name': 'Solstice body oil', 'category': 'Body', 'image': 'solstice.jpg',
        'price': '36.00', 'stock': 15,
        'description': 'Apricot kernel and orange peel in a dry oil that will not '
                       'mark your clothes. Best on damp skin. 100 ml.',
        'reviews': [('Rafael', 4, 'Smells like late summer. Dries quickly.')],
    },
    {
        'name': 'Root hand balm', 'category': 'Body', 'image': 'root.jpg',
        'price': '18.00', 'stock': 0,
        'description': 'Shea, beeswax and vetiver for hands that garden, cook or '
                       'climb. Warm it between your palms first. 60 ml.',
        'reviews': [('Hana', 4, 'Lives in my coat pocket all winter.')],
    },
]


class Command(BaseCommand):
    help = ('Load the demo catalogue. Safe to run again: it resets the '
            'demo products and leaves everything else alone.')

    def add_arguments(self, parser):
        parser.add_argument(
            '--replace', action='store_true',
            help='also delete every product that is not part of the demo')
        parser.add_argument(
            '--if-empty', action='store_true',
            help='do nothing when the shop already has products')

    @transaction.atomic
    def handle(self, *args, **options):
        if options['if_empty'] and Product.objects.exists():
            self.stdout.write('The shop already has products')
            return

        if options['replace']:
            others = Product.objects.exclude(
                name__in=[item['name'] for item in PRODUCTS])
            Review.objects.filter(product__in=others).delete()
            count = others.count()
            others.delete()
            self.stdout.write(f'Deleted {count} other products')

        # The shop lists the newest first, so create the first one last
        for item in reversed(PRODUCTS):
            if not default_storage.exists(item['image']):
                with open(IMAGES / item['image'], 'rb') as image:
                    default_storage.save(item['image'], File(image))

            reviews = item['reviews']
            product, _ = Product.objects.update_or_create(
                name=item['name'],
                defaults={
                    'brand': 'Elem',
                    'category': item['category'],
                    'description': item['description'],
                    'image': item['image'],
                    'price': Decimal(item['price']),
                    'countInStock': item['stock'],
                },
            )
            # Demo reviews have no user, so real customers' reviews are kept
            product.review_set.filter(user=None).delete()
            for name, rating, comment in reviews:
                Review.objects.create(
                    product=product, name=name, rating=rating, comment=comment)

            ratings = [review.rating for review in product.review_set.all()]
            product.numReviews = len(ratings)
            product.rating = Decimal(sum(ratings)) / len(ratings)
            product.save()

        self.stdout.write(self.style.SUCCESS(
            f'Loaded {len(PRODUCTS)} demo products'))
