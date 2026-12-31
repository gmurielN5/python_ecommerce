import { useNavigate } from 'react-router-dom';
import { TextField } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  addShippingAddress,
  selectShippingAddress,
} from '../store/cart/cartSlice';

import { useFields } from '../hooks/useFields';
import { CheckoutSteps } from '../components/CheckoutSteps';
import { Form, Page } from '../ui';

const ShippingPage: React.FC = () => {
  const saved = useAppSelector(selectShippingAddress);
  const { values, field } = useFields({
    address: saved?.address ?? '',
    city: saved?.city ?? '',
    postalCode: saved?.postalCode ?? '',
    country: saved?.country ?? '',
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const submitHandler = () => {
    dispatch(addShippingAddress(values));
    navigate('/payment');
  };

  return (
    <Page title="Where should it go?" width="sm">
      <CheckoutSteps current={0} />
      <Form onSubmit={submitHandler} submitLabel="Continue">
        <TextField
          {...field('address')}
          required
          label="Address"
          autoComplete="street-address"
        />
        <TextField
          {...field('city')}
          required
          label="City"
          autoComplete="address-level2"
        />
        <TextField
          {...field('postalCode')}
          required
          label="Postal Code"
          autoComplete="postal-code"
        />
        <TextField
          {...field('country')}
          required
          label="Country"
          autoComplete="country-name"
        />
      </Form>
    </Page>
  );
};

export default ShippingPage;
