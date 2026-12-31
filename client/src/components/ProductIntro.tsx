import { Link } from 'react-router-dom';
import { Stack, Typography } from '@mui/material';

import { ProductType } from '../store/products/productsSlice';
import { categoryPath } from '../lib/paths';
import { plural } from '../lib/plural';
import { findCategory } from '../theme/categories';
import { Stars } from './Stars';

type ProductIntroProps = {
  product: ProductType;
  heading: 'h1' | 'h3';
};

export const ProductIntro: React.FC<ProductIntroProps> = ({
  product,
  heading,
}) => {
  const category = findCategory(product.category);

  return (
    <Stack spacing={2}>
      {category && (
        <Typography variant="eyebrow" sx={{ color: category.color }}>
          <Link to={categoryPath(category.name)}>
            {category.name}
          </Link>
        </Typography>
      )}
      <Typography component={heading} variant="h2">
        {product.name}
      </Typography>
      <Stars
        value={product.rating}
        caption={plural(product.numReviews, 'review')}
      />
      <Typography variant="lead">{product.description}</Typography>
    </Stack>
  );
};
