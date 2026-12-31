import { Stack, Typography } from '@mui/material';

type LabelValueProps = {
  label: string;
  value: string;
  emphasis?: boolean;
};

export const LabelValue: React.FC<LabelValueProps> = ({
  label,
  value,
  emphasis,
}) => {
  const variant = emphasis ? 'h5' : 'body1';

  return (
    <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
      <Typography component="span" variant={variant}>
        {label}
      </Typography>
      <Typography component="span" variant={variant}>
        {value}
      </Typography>
    </Stack>
  );
};
