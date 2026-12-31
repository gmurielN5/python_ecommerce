import { ReactNode } from 'react';
import { Alert, CircularProgress } from '@mui/material';

type MessageProps = {
  severity: 'error' | 'warning' | 'info' | 'success';
  /** Shows a spinner in place of the icon. */
  busy?: boolean;
  children: ReactNode;
};

export const Message: React.FC<MessageProps> = ({
  severity,
  busy = false,
  children,
}) => (
  <Alert
    severity={severity}
    icon={
      busy ? (
        <CircularProgress size={22} color="inherit" aria-hidden />
      ) : undefined
    }
  >
    {children}
  </Alert>
);
