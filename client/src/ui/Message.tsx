import { ReactNode } from 'react';
import { Alert } from '@mui/material';

type MessageProps = {
  severity: 'error' | 'warning' | 'info' | 'success';
  children: ReactNode;
};

export const Message: React.FC<MessageProps> = ({
  severity,
  children,
}) => <Alert severity={severity}>{children}</Alert>;
