import { Stack } from '@mui/material';

import { ProductType } from '../store/products/productsSlice';
import { Thumbnail } from '../ui';

export const ProductName: React.FC<{ product: ProductType }> = ({
  product,
}) => (
  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
    <Thumbnail src={product.image} size="small" />
    <span>{product.name}</span>
  </Stack>
);
