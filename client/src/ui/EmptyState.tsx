import { Link } from 'react-router-dom';
import { Button, Stack, Typography } from '@mui/material';

type EmptyStateProps = {
  message: string;
  action: { label: string; to: string };
};

export const EmptyState: React.FC<EmptyStateProps> = ({
  message,
  action,
}) => (
  <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
    <Typography>{message}</Typography>
    <Button component={Link} to={action.to} variant="contained">
      {action.label}
    </Button>
  </Stack>
);
