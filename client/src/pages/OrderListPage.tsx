import { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectOrderError,
  selectOrderList,
  selectOrderLoading,
} from '../store/order/orderSlice';
import { getOrdersList } from '../store/order/orderActions';

import { OrdersTable } from '../components/OrdersTable';
import { AsyncContent, Page } from '../ui';

const OrdersListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const ordersList = useAppSelector(selectOrderList);
  const loading = useAppSelector(selectOrderLoading);
  const error = useAppSelector(selectOrderError);

  useEffect(() => {
    dispatch(getOrdersList());
  }, [dispatch]);

  return (
    <Page title="Orders">
      <AsyncContent loading={loading} error={error}>
        <OrdersTable orders={ordersList} showCustomer />
      </AsyncContent>
    </Page>
  );
};

export default OrdersListPage;
