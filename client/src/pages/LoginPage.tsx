import { TextField } from '@mui/material';

import { useAppDispatch } from '../store/hooks';
import { login } from '../store/user/userActions';

import image from '../assets/categories/hydrate.jpg';
import { useFields } from '../hooks/useFields';
import { AuthForm } from '../components/AuthForm';

const LoginPage: React.FC = () => {
  const { values, field } = useFields({ email: '', password: '' });
  const dispatch = useAppDispatch();

  return (
    <AuthForm
      title="Log in"
      image={image}
      submitLabel="Log in"
      onSubmit={() => dispatch(login(values))}
      alternative={{
        question: 'New here?',
        label: 'Create an account',
        to: '/register',
      }}
    >
      <TextField
        {...field('email')}
        required
        label="Email Address"
        autoComplete="email"
      />
      <TextField
        {...field('password')}
        required
        label="Password"
        type="password"
        autoComplete="current-password"
      />
    </AuthForm>
  );
};

export default LoginPage;
