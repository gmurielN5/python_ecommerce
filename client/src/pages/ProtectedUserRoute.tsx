import { Outlet, Navigate, useLocation } from 'react-router-dom';

import { useAppSelector } from '../store/hooks';

import { selectUser } from '../store/user/userSlice';

const ProtectedUserRoute: React.FC = () => {
  const user = useAppSelector(selectUser);
  const location = useLocation();
  return user ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};
export default ProtectedUserRoute;
