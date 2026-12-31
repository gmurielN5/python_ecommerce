import { FormEvent, ReactNode } from 'react';
import { Button, Stack } from '@mui/material';

import { Message } from './Message';

type FormProps = {
  onSubmit: () => void;
  submitLabel: string;
  disabled?: boolean;
  error?: string | null;
  children: ReactNode;
};

export const Form: React.FC<FormProps> = ({
  onSubmit,
  submitLabel,
  disabled,
  error,
  children,
}) => (
  <Stack
    component="form"
    spacing={2}
    onSubmit={(e: FormEvent<HTMLElement>) => {
      e.preventDefault();
      onSubmit();
    }}
  >
    {error && <Message severity="error">{error}</Message>}
    {children}
    <Button
      type="submit"
      variant="contained"
      size="large"
      disabled={disabled}
    >
      {submitLabel}
    </Button>
  </Stack>
);
