import { useEffect, useState } from 'react';
import { TextField } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectUser,
  selectUserError,
  selectUserLoading,
} from '../store/user/userSlice';
import { updateUser } from '../store/user/userActions';
import { getUserOrdersList } from '../store/order/orderActions';
import { selectOrderList } from '../store/order/orderSlice';

import { useFields } from '../hooks/useFields';
import { NewPasswordFields } from '../components/NewPasswordFields';
import { OrdersTable } from '../components/OrdersTable';
import { Columns, EmptyState, Form, Page, Panel } from '../ui';

const ProfileForm: React.FC = () => {
  const user = useAppSelector(selectUser);
  const loading = useAppSelector(selectUserLoading);
  const serverError = useAppSelector(selectUserError);
  const dispatch = useAppDispatch();

  const { values, field } = useFields({
    name: user?.name ?? '',
    email: user?.email ?? '',
    password: '',
    passwordConfirm: '',
  });
  const [error, setError] = useState('');

  const submitHandler = () => {
    const { passwordConfirm, ...account } = values;
    if (account.password !== passwordConfirm) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    if (user) {
      dispatch(updateUser({ id: user._id, ...account }));
    }
  };

  return (
    <Form
      onSubmit={submitHandler}
      submitLabel="Update"
      disabled={loading}
      error={error || serverError}
    >
      <TextField {...field('name')} required label="Name" />
      <TextField {...field('email')} required label="Email Address" />
      <NewPasswordFields
        password={field('password')}
        confirm={field('passwordConfirm')}
      />
    </Form>
  );
};

const ProfilePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const orders = useAppSelector(selectOrderList);

  useEffect(() => {
    if (user) {
      dispatch(getUserOrdersList());
    }
  }, [user, dispatch]);

  return (
    <Page title="Your account">
      <Columns>
        {orders.length ? (
          <OrdersTable orders={orders} />
        ) : (
          <EmptyState
            message="You haven’t ordered anything yet."
            action={{ label: 'Browse the collection', to: '/' }}
          />
        )}
        <Panel title="Your details">
          <ProfileForm />
        </Panel>
      </Columns>
    </Page>
  );
};

export default ProfilePage;
