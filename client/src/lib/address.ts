import { ShippingAddressType } from '../store/cart/cartSlice';

export const formatAddress = ({
  address,
  city,
  postalCode,
  country,
}: ShippingAddressType): string =>
  [address, city, postalCode, country].filter(Boolean).join(', ');
