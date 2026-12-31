import { Link } from 'react-router-dom';
import { Button } from '@mui/material';

import { OrderType } from '../store/order/orderSlice';
import { formatDate } from '../lib/date';
import { formatMoney } from '../lib/money';
import { orderPath } from '../lib/paths';
import { Column, DataTable, StatusChip } from '../ui';

const CUSTOMER: Column<OrderType> = {
  header: 'Customer',
  cell: (order) => order.user?.name,
};

const COLUMNS: Column<OrderType>[] = [
  {
    header: 'Order',
    cell: ({ _id }) => <Link to={orderPath(_id)}>{_id}</Link>,
  },
  { header: 'Date', cell: (order) => formatDate(order.createdAt) },
  {
    header: 'Total',
    align: 'right',
    cell: (order) => formatMoney(order.totalPrice),
  },
  {
    header: 'Paid',
    cell: ({ isPaid, paidAt }) => (
      <StatusChip
        active={isPaid}
        color="success"
        label={isPaid ? formatDate(paidAt) : 'Not paid'}
      />
    ),
  },
  {
    header: 'Delivered',
    cell: ({ isDelivered, deliveredAt }) => (
      <StatusChip
        active={isDelivered}
        color="success"
        label={isDelivered ? formatDate(deliveredAt) : 'Not yet'}
      />
    ),
  },
  {
    header: '',
    align: 'right',
    cell: ({ _id }) => (
      <Button
        component={Link}
        to={orderPath(_id)}
        size="small"
        variant="outlined"
        aria-label={`Details of order ${_id}`}
      >
        Details
      </Button>
    ),
  },
];

export const OrdersTable: React.FC<{
  orders: OrderType[];
  showCustomer?: boolean;
}> = ({ orders, showCustomer }) => (
  <DataTable
    rows={orders}
    columns={
      showCustomer
        ? [COLUMNS[0], CUSTOMER, ...COLUMNS.slice(1)]
        : COLUMNS
    }
  />
);
