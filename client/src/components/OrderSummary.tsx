import { ReactNode } from 'react';
import { Divider } from '@mui/material';

import { formatMoney } from '../lib/money';
import { LabelValue, Panel } from '../ui';

type OrderSummaryProps = {
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  children?: ReactNode;
};

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  itemsPrice,
  shippingPrice,
  taxPrice,
  totalPrice,
  children,
}) => (
  <Panel title="Order summary" sticky>
    <LabelValue label="Items" value={formatMoney(itemsPrice)} />
    <LabelValue
      label="Delivery"
      value={
        Number(shippingPrice) ? formatMoney(shippingPrice) : 'Free'
      }
    />
    <LabelValue label="Tax" value={formatMoney(taxPrice)} />
    <Divider />
    <LabelValue
      label="Total"
      value={formatMoney(totalPrice)}
      emphasis
    />
    {children}
  </Panel>
);
