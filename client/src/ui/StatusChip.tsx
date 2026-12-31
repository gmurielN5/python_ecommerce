import { Chip } from '@mui/material';

type StatusChipProps = {
  label: string;
  active: boolean;
  color?: 'primary' | 'success';
};

export const StatusChip: React.FC<StatusChipProps> = ({
  label,
  active,
  color = 'primary',
}) => (
  <Chip
    size="small"
    label={label}
    color={active ? color : 'default'}
    variant={active ? 'filled' : 'outlined'}
  />
);
