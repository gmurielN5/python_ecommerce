import { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { Stack, Typography } from '@mui/material';

import { useAppSelector } from '../store/hooks';
import {
  selectUser,
  selectUserError,
  selectUserLoading,
} from '../store/user/userSlice';
import { Form, Split } from '../ui';

type AuthFormProps = {
  title: string;
  image: string;
  submitLabel: string;
  onSubmit: () => void;
  error?: string;
  alternative: { question: string; label: string; to: string };
  children: ReactNode;
};

export const AuthForm: React.FC<AuthFormProps> = ({
  title,
  image,
  submitLabel,
  onSubmit,
  error,
  alternative,
  children,
}) => {
  const user = useAppSelector(selectUser);
  const loading = useAppSelector(selectUserLoading);
  const serverError = useAppSelector(selectUserError);
  const { state } = useLocation();

  if (user) {
    return <Navigate to={state?.from?.pathname || '/'} replace />;
  }

  return (
    <main>
      <Split image={image} size="form">
        <Stack spacing={3}>
          <Typography component="h1" variant="h2">
            {title}
          </Typography>
          <Form
            onSubmit={onSubmit}
            submitLabel={submitLabel}
            disabled={loading}
            error={error || serverError}
          >
            {children}
          </Form>
          <Typography>
            {alternative.question}{' '}
            <Link to={alternative.to} state={state}>
              {alternative.label}
            </Link>
          </Typography>
        </Stack>
      </Split>
    </main>
  );
};
