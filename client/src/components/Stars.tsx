import { Rating, Stack, Typography } from '@mui/material';

type StarsProps = { value: number; caption: string };

export const Stars: React.FC<StarsProps> = ({ value, caption }) => (
  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
    {/* The API sends the rating as a string */}
    <Rating
      value={Number(value)}
      precision={0.5}
      size="small"
      readOnly
    />
    <Typography variant="body2" color="textSecondary">
      {caption}
    </Typography>
  </Stack>
);
