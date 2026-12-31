import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Rating, TextField, Typography } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  ProductType,
  selectError,
  selectLoading,
} from '../store/products/productsSlice';
import { createProductReview } from '../store/products/productActions';
import { selectUser } from '../store/user/userSlice';

import { productPath } from '../lib/paths';
import { Form } from '../ui';

export const ReviewForm: React.FC<{ product: ProductType }> = ({ product }) => {
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');

  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);

  const submitHandler = async () => {
    const result = await dispatch(
      createProductReview({
        id: product._id,
        review: { rating: rating ?? 0, comment },
      })
    );
    if (createProductReview.fulfilled.match(result)) {
      setRating(null);
      setComment('');
    }
  };

  if (!user) {
    const from = { pathname: productPath(product._id) };
    return (
      <Typography>
        <Link to="/login" state={{ from }}>
          Log in
        </Link>{' '}
        to write a review.
      </Typography>
    );
  }

  return (
    <Form
      onSubmit={submitHandler}
      submitLabel="Post review"
      disabled={loading || !rating}
      error={error}
    >
      <Rating
        name="rating"
        size="large"
        aria-label="Your rating"
        value={rating}
        onChange={(_, value) => setRating(value)}
      />
      <TextField
        id="comment"
        label="Review"
        multiline
        rows={4}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
    </Form>
  );
};
