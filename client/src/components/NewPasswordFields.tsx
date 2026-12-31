import { TextField, TextFieldProps } from '@mui/material';

type NewPasswordFieldsProps = {
  password: TextFieldProps;
  confirm: TextFieldProps;
  required?: boolean;
};

export const NewPasswordFields: React.FC<NewPasswordFieldsProps> = ({
  password,
  confirm,
  required,
}) => (
  <>
    <TextField
      {...password}
      required={required}
      label="Password"
      type="password"
      autoComplete="new-password"
    />
    <TextField
      {...confirm}
      required={required}
      label="Confirm Password"
      type="password"
      autoComplete="new-password"
    />
  </>
);
