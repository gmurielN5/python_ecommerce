import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  addPaymentMethod,
  selectShippingAddress,
} from '../store/cart/cartSlice';

import {
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
} from '@mui/material';

import { CheckoutSteps } from '../components/CheckoutSteps';
import { Form, Page } from '../ui';

const PaymentPage: React.FC = () => {
  const shippingAddress = useAppSelector(selectShippingAddress);
  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  if (!shippingAddress) {
    return <Navigate to="/shipping" replace />;
  }

  const submitHandler = () => {
    dispatch(addPaymentMethod(paymentMethod));
    navigate('/placeorder');
  };

  return (
    <Page title="How would you like to pay?" width="sm">
      <CheckoutSteps current={1} />
      <Form onSubmit={submitHandler} submitLabel="Continue">
        <RadioGroup
          aria-label="Payment method"
          name="paymentMethod"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <FormControlLabel
            value="PayPal"
            control={<Radio />}
            label="PayPal or credit card"
          />
        </RadioGroup>
        <Typography color="textSecondary">
          This is a demo shop, so no payment is taken.
        </Typography>
      </Form>
    </Page>
  );
};

export default PaymentPage;
