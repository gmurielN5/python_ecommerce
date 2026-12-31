import { useEffect } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearCart,
  selectCart,
  selectPaymentMethod,
  selectShippingAddress,
} from '../store/cart/cartSlice';
import {
  clearOrderItem,
  selectOrder,
  selectOrderError,
  selectOrderLoading,
  selectOrderSuccess,
} from '../store/order/orderSlice';
import { createOrder } from '../store/order/orderActions';

import { Button, Stack, Typography } from '@mui/material';

import { formatAddress } from '../lib/address';
import { calculateTotals } from '../lib/checkout';
import { CheckoutSteps } from '../components/CheckoutSteps';
import { LineItem } from '../components/LineItem';
import { OrderSummary } from '../components/OrderSummary';
import { Columns, DividedList, Message, Page, Panel } from '../ui';

const PlaceOrderPage: React.FC = () => {
  const cartItems = useAppSelector(selectCart);
  const shippingAddress = useAppSelector(selectShippingAddress);
  const paymentMethod = useAppSelector(selectPaymentMethod);
  const orderDetail = useAppSelector(selectOrder);
  const orderLoading = useAppSelector(selectOrderLoading);
  const orderError = useAppSelector(selectOrderError);
  const orderSuccess = useAppSelector(selectOrderSuccess);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const totals = calculateTotals(cartItems);

  useEffect(() => {
    if (orderSuccess && orderDetail) {
      dispatch(clearCart());
      dispatch(clearOrderItem());
      navigate(`/order/${orderDetail._id}`);
    }
  }, [orderSuccess, orderDetail, navigate, dispatch]);

  // Placing the order clears the cart, so only redirect before that
  if (!orderSuccess && cartItems.length > 0) {
    if (!shippingAddress) return <Navigate to="/shipping" replace />;
    if (!paymentMethod) return <Navigate to="/payment" replace />;
  }

  const handleOrder = () => {
    if (shippingAddress && paymentMethod) {
      dispatch(
        createOrder({
          orderItems: cartItems,
          shippingAddress,
          paymentMethod,
          ...totals,
        })
      );
    }
  };

  return (
    <Page title="Review your order">
      <CheckoutSteps current={2} />
      <Columns>
        <Stack spacing={3}>
          <Panel title="Items">
            {cartItems.length === 0 && (
              <Typography>
                Your cart is empty.{' '}
                <Link to="/">Browse the collection</Link>
              </Typography>
            )}
            <DividedList>
              {cartItems.map((item) => (
                <LineItem
                  key={item._id}
                  item={item}
                  productId={item._id}
                />
              ))}
            </DividedList>
          </Panel>
          <Panel title="Shipping">
            {shippingAddress && (
              <Typography>
                {formatAddress(shippingAddress)}
              </Typography>
            )}
            <Link to="/shipping">Change address</Link>
          </Panel>
          <Panel title="Payment">
            <Typography>{paymentMethod}</Typography>
          </Panel>
        </Stack>
        <OrderSummary {...totals}>
          {orderError && (
            <Message severity="error">{orderError}</Message>
          )}
          <Button
            variant="contained"
            size="large"
            disabled={cartItems.length === 0 || orderLoading}
            onClick={handleOrder}
          >
            Place order
          </Button>
        </OrderSummary>
      </Columns>
    </Page>
  );
};

export default PlaceOrderPage;
