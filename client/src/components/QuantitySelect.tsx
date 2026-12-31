import { MenuItem, TextField } from '@mui/material';

import { quantityOptions } from '../lib/quantity';

type QuantitySelectProps = {
  id: string;
  label: string;
  hideLabel?: boolean;
  stock: number;
  value: number;
  onChange: (quantity: number) => void;
};

export const QuantitySelect: React.FC<QuantitySelectProps> = ({
  id,
  label,
  hideLabel,
  stock,
  value,
  onChange,
}) => (
  <TextField
    select
    id={id}
    label={hideLabel ? undefined : label}
    size={hideLabel ? 'small' : 'medium'}
    value={value}
    onChange={(e) => onChange(Number(e.target.value))}
    slotProps={{
      select: {
        SelectDisplayProps: hideLabel ? { 'aria-label': label } : {},
      },
    }}
    sx={{ minWidth: hideLabel ? 72 : 110 }}
  >
    {quantityOptions(stock, value).map((quantity) => (
      <MenuItem key={quantity} value={quantity}>
        {quantity}
      </MenuItem>
    ))}
  </TextField>
);
