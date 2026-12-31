import { Typography } from '@mui/material';

import { ProductType } from '../store/products/productsSlice';
import { DividedList } from '../ui';
import { Stars } from './Stars';

export const ReviewList: React.FC<{ product: ProductType }> = ({
  product,
}) =>
  product.reviews.length === 0 ? (
    <Typography color="textSecondary">
      No reviews yet. Be the first to write one.
    </Typography>
  ) : (
    <DividedList>
      {product.reviews.map((review) => (
        <li key={review._id}>
          <Stars value={review.rating} caption={review.name} />
          <Typography>{review.comment}</Typography>
        </li>
      ))}
    </DividedList>
  );
