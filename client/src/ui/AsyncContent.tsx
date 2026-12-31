import { ReactNode } from 'react';

import { Loader } from './Loader';
import { Message } from './Message';

type AsyncContentProps = {
  loading: boolean;
  error: string | null;
  children: ReactNode;
};

export const AsyncContent: React.FC<AsyncContentProps> = ({
  loading,
  error,
  children,
}) => {
  if (loading) return <Loader />;
  if (error) return <Message severity="error">{error}</Message>;
  return children;
};
