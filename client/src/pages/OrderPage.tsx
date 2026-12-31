import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  deliverOrder,
  getOrderDetails,
} from '../store/order/orderActions';
import {
  selectOrder,
  selectOrderError,
  selectOrderLoading,
} from '../store/order/orderSlice';
import { selectUser } from '../store/user/userSlice';

import { Button, Stack, Typography } from '@mui/material';

import { formatAddress } from '../lib/address';
import { formatDate } from '../lib/date';
import { LineItem } from '../components/LineItem';
import { OrderSummary } from '../components/OrderSummary';
import {
  AsyncContent,
  Columns,
  DividedList,
  Message,
  Page,
  Panel,
} from '../ui';

const OrderPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const order = useAppSelector(selectOrder);
  const loading = useAppSelector(selectOrderLoading);
  const error = useAppSelector(selectOrderError);
  const userInfo = useAppSelector(selectUser);

  const dispatch = useAppDispatch();
  const isLoaded = order?._id === Number(id);

  useEffect(() => {
    if (!isLoaded) {
      dispatch(getOrderDetails(Number(id)));
    }
  }, [isLoaded, id, dispatch]);

  if (!order || !isLoaded) {
    return (
      <Page title={`Order ${id}`}>
        <AsyncContent loading={!error} error={error}>
          {null}
        </AsyncContent>
      </Page>
    );
  }

  const itemsPrice = order.orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const canDeliver =
    userInfo?.isAdmin && order.isPaid && !order.isDelivered;

  return (
    <Page
      title={`Order ${order._id}`}
      action={
        <Typography color="textSecondary">
          Placed on {formatDate(order.createdAt)}
        </Typography>
      }
    >
      {error && <Message severity="error">{error}</Message>}
      <Columns>
        <Stack spacing={3}>
          <Panel title="Items">
            <DividedList>
              {order.orderItems.map((item) => (
                <LineItem
                  key={item._id}
                  item={item}
                  productId={item.product}
                />
              ))}
            </DividedList>
          </Panel>
          <Panel title="Shipping">
            <Typography noWrap>
              {order.user.name}, {order.user.email}
            </Typography>
            {order.shippingAddress && (
              <Typography>
                {formatAddress(order.shippingAddress)}
              </Typography>
            )}
            <Message
              severity={order.isDelivered ? 'success' : 'info'}
            >
              {order.isDelivered
                ? `Delivered on ${formatDate(order.deliveredAt)}`
                : 'Not delivered yet'}
            </Message>
          </Panel>
          <Panel title="Payment">
            <Typography>{order.paymentMethod}</Typography>
            <Message severity={order.isPaid ? 'success' : 'info'}>
              {order.isPaid
                ? `Paid on ${formatDate(order.paidAt)}`
                : 'Not paid. This is a demo shop, so no payment is taken.'}
            </Message>
          </Panel>
        </Stack>
        <OrderSummary
          itemsPrice={itemsPrice}
          shippingPrice={order.shippingPrice}
          taxPrice={order.taxPrice}
          totalPrice={order.totalPrice}
        >
          {canDeliver && (
            <Button
              variant="contained"
              disabled={loading}
              onClick={() => dispatch(deliverOrder(order))}
            >
              Mark As Delivered
            </Button>
          )}
        </OrderSummary>
      </Columns>
    </Page>
  );
};

export default OrderPage;
