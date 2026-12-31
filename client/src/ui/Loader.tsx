import { Box, CircularProgress } from '@mui/material';

export const Loader: React.FC = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      py: 6,
    }}
  >
    <CircularProgress aria-label="Loading" />
  </Box>
);
