import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout, selectUser } from '../store/user/userSlice';
import { clearCart } from '../store/cart/cartSlice';
import { clearOrderItem } from '../store/order/orderSlice';

export type NavLink = { label: string; to: string };

export const ADMIN_LINKS: NavLink[] = [
  { label: 'Users', to: '/admin/userlist' },
  { label: 'Products', to: '/admin/productlist' },
  { label: 'Orders', to: '/admin/orderlist' },
];

export const useAccount = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);

  const logOut = () => {
    dispatch(logout());
    dispatch(clearCart());
    dispatch(clearOrderItem());
  };

  return { user, logOut };
};
