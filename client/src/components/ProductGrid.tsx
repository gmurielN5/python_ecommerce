import { Skeleton, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

import { ProductType } from '../store/products/productsSlice';
import { IMAGE_RATIO } from '../theme/tokens';
import { ProductCard } from './ProductCard';

const Grid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(4, 2),
  transition: theme.transitions.create('opacity'),
  '&[aria-busy="true"]': { opacity: 0.5 },
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: theme.spacing(6, 3),
  },
  [theme.breakpoints.up('lg')]: {
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  },
}));

export const ProductGrid: React.FC<{
  products: ProductType[];
  loading?: boolean;
}> = ({ products, loading = false }) => (
  <Grid aria-busy={loading}>
    {products.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))}
  </Grid>
);

export const ProductGridSkeleton: React.FC = () => (
  <Grid role="status" aria-label="Loading products">
    {Array.from({ length: 4 }, (_, index) => (
      <Stack key={index} spacing={1}>
        <Skeleton
          variant="rectangular"
          height="auto"
          sx={{ aspectRatio: IMAGE_RATIO }}
        />
        <Skeleton />
        <Skeleton width="50%" />
      </Stack>
    ))}
  </Grid>
);
