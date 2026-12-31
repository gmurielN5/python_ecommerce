import { useState } from 'react';
import { TextField } from '@mui/material';

import { useAppDispatch } from '../store/hooks';
import { register } from '../store/user/userActions';

import image from '../assets/categories/body.jpg';
import { useFields } from '../hooks/useFields';
import { AuthForm } from '../components/AuthForm';
import { NewPasswordFields } from '../components/NewPasswordFields';

const RegisterPage: React.FC = () => {
  const { values, field } = useFields({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
  });
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();

  const submitHandler = () => {
    const { passwordConfirm, ...account } = values;
    if (account.password !== passwordConfirm) {
      setError('Passwords do not match');
      return;
    }
    setError('');
    dispatch(register(account));
  };

  return (
    <AuthForm
      title="Create an account"
      image={image}
      submitLabel="Register"
      onSubmit={submitHandler}
      error={error}
      alternative={{
        question: 'Already have an account?',
        label: 'Log in',
        to: '/login',
      }}
    >
      <TextField
        {...field('name')}
        required
        label="Name"
        autoComplete="name"
      />
      <TextField
        {...field('email')}
        required
        label="Email Address"
        autoComplete="email"
      />
      <NewPasswordFields
        password={field('password')}
        confirm={field('passwordConfirm')}
        required
      />
    </AuthForm>
  );
};

export default RegisterPage;
