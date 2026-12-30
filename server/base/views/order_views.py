from decimal import Decimal, ROUND_HALF_UP

from django.db import transaction
from django.utils import timezone
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser

from rest_framework.response import Response

from base.models import Product, Order, OrderItem, ShippingAddress
from base.serializers import OrderSerializer

from rest_framework import status

# Keep in sync with the estimate shown in client/src/pages/PlaceOrderPage.tsx
TAX_RATE = Decimal('0.082')
SHIPPING_PRICE = Decimal('10.00')
FREE_SHIPPING_ABOVE = Decimal('100')


class InvalidOrder(Exception):
    """The order can't be accepted; the message is shown to the customer."""


def parseQuantities(orderItems):
    """Return {product id: quantity}, combining repeated products."""
    if not isinstance(orderItems, list) or not orderItems:
        raise InvalidOrder('No Order Items')

    quantities = {}
    for item in orderItems:
        if not isinstance(item, dict):
            raise InvalidOrder('Invalid order item')
        product_id, quantity = item.get('_id'), item.get('quantity')
        # type() rather than isinstance(), because True is also an int
        if type(product_id) is not int or type(quantity) is not int or quantity < 1:
            raise InvalidOrder('Invalid order item')
        quantities[product_id] = quantities.get(product_id, 0) + quantity
    return quantities


def createOrder(user, data):
    """Create an order using the prices and stock in the database."""
    quantities = parseQuantities(data.get('orderItems'))

    address = data.get('shippingAddress')
    if not isinstance(address, dict):
        raise InvalidOrder('Shipping address is required')
    if not data.get('paymentMethod'):
        raise InvalidOrder('Payment method is required')

    with transaction.atomic():
        # Lock the products so simultaneous orders can't oversell them
        products = list(Product.objects.select_for_update().filter(
            _id__in=quantities).order_by('_id'))
        if len(products) != len(quantities):
            raise InvalidOrder('A product in your cart no longer exists')

        for product in products:
            if product.price is None:
                raise InvalidOrder(f'{product.name} is not available')
            if (product.countInStock or 0) < quantities[product._id]:
                raise InvalidOrder(f'Not enough stock for {product.name}')

        itemsPrice = sum(p.price * quantities[p._id] for p in products)
        shippingPrice = (Decimal('0.00') if itemsPrice > FREE_SHIPPING_ABOVE
                         else SHIPPING_PRICE)
        taxPrice = (itemsPrice * TAX_RATE).quantize(
            Decimal('0.01'), rounding=ROUND_HALF_UP)

        order = Order.objects.create(
            user=user,
            paymentMethod=data['paymentMethod'],
            taxPrice=taxPrice,
            shippingPrice=shippingPrice,
            totalPrice=itemsPrice + shippingPrice + taxPrice,
        )

        ShippingAddress.objects.create(
            order=order,
            address=address.get('address'),
            city=address.get('city'),
            postalCode=address.get('postalCode'),
            country=address.get('country'),
        )

        for product in products:
            quantity = quantities[product._id]
            OrderItem.objects.create(
                product=product,
                order=order,
                name=product.name,
                quantity=quantity,
                price=product.price,
                image=product.image.url if product.image else '',
            )
            product.countInStock -= quantity
            product.save(update_fields=['countInStock'])

    return order


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def addOrderItems(request):
    try:
        order = createOrder(request.user, request.data)
    except InvalidOrder as error:
        return Response(str(error), status=status.HTTP_400_BAD_REQUEST)

    serializer = OrderSerializer(order, many=False)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getMyOrders(request):
    user = request.user
    orders = user.order_set.all()
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def getOrders(request):
    orders = Order.objects.all()
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def getOrderById(request, pk):
    user = request.user

    try:
        order = Order.objects.get(_id=pk)
        if user.is_staff or order.user == user:
            serializer = OrderSerializer(order, many=False)
            return Response(serializer.data)

        return Response('Not authorized to view order', status=status.HTTP_400_BAD_REQUEST)

    except:
        return Response('Order does not exist', status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
# Admin only: customers' orders must be marked paid by a verified payment
# webhook once a payment provider is connected, never by the browser.
@permission_classes([IsAdminUser])
def updateOrderToPaid(request, pk):
    order = Order.objects.get(_id=pk)

    order.isPaid = True
    order.paidAt = timezone.now()
    order.save()
    return Response(OrderSerializer(order, many=False).data)


@api_view(['PUT'])
@permission_classes([IsAdminUser])
def updateOrderToDelivered(request, pk):
    order = Order.objects.get(_id=pk)

    order.isDelivered = True
    order.deliveredAt = timezone.now()
    order.save()

    return Response(OrderSerializer(order, many=False).data)
