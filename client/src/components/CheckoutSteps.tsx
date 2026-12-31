import { Link } from 'react-router-dom';
import { Stepper, Step, StepButton } from '@mui/material';

const STEPS = [
  { label: 'Shipping', to: '/shipping' },
  { label: 'Payment', to: '/payment' },
  { label: 'Review', to: '/placeorder' },
];

export const CheckoutSteps: React.FC<{ current: number }> = ({
  current,
}) => (
  <Stepper activeStep={current} alternativeLabel sx={{ mb: 5 }}>
    {STEPS.map(({ label, to }, index) => (
      <Step key={to}>
        <StepButton
          component={Link}
          to={to}
          disabled={index > current}
        >
          {label}
        </StepButton>
      </Step>
    ))}
  </Stepper>
);
