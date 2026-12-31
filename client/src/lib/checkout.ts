import { CartItemsType } from '../store/cart/cartSlice';

// An estimate for display. The server calculates the real total in
// server/base/views/order_views.py, so keep the two in sync.
export const FREE_DELIVERY_ABOVE = 100;
const DELIVERY_PRICE = 10;
const TAX_RATE = 0.082;

const round = (amount: number) => Number(amount.toFixed(2));

export const calculateTotals = (items: CartItemsType[]) => {
  const itemsPrice = round(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  const shippingPrice =
    itemsPrice > FREE_DELIVERY_ABOVE ? 0 : DELIVERY_PRICE;
  const taxPrice = round(TAX_RATE * itemsPrice);
  const totalPrice = round(itemsPrice + shippingPrice + taxPrice);
  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
};
