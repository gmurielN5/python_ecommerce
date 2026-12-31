import { Link } from 'react-router-dom';
import { Box, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import { ProductType } from '../store/products/productsSlice';
import { formatMoney } from '../lib/money';
import { productPath } from '../lib/paths';
import { FramedImage } from '../ui';
import { AddToCartButton } from './AddToCartButton';
import { Stars } from './Stars';

const CardLink = styled(Link)(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(1.5),
  textDecoration: 'none',
  '&:hover h3': { textDecoration: 'underline' },
}));

export const ProductCard: React.FC<{ product: ProductType }> = ({
  product,
}) => (
  <Stack component="article" spacing={0.5} sx={{ height: '100%' }}>
    <CardLink to={productPath(product._id)}>
      <FramedImage
        src={product.image}
        badge={product.countInStock === 0 ? 'Sold out' : undefined}
      />
      <Typography component="h3" variant="h6">
        {product.name}
      </Typography>
    </CardLink>
    <Stars
      value={product.rating}
      caption={`(${product.numReviews})`}
    />
    {/* Lines up the prices of cards in the same row */}
    <Box sx={{ flexGrow: 1 }} />
    <Stack
      direction="row"
      sx={{ alignItems: 'center', justifyContent: 'space-between' }}
    >
      <Typography variant="price">
        {formatMoney(product.price)}
      </Typography>
      <AddToCartButton product={product} />
    </Stack>
  </Stack>
);
