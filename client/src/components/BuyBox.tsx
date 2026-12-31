import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Stack, Typography } from '@mui/material';

import { ProductType } from '../store/products/productsSlice';
import { formatMoney } from '../lib/money';
import { QuantitySelect } from './QuantitySelect';

const LOW_STOCK = 5;

const stockText = (stock: number) => {
  if (stock === 0) return 'Out of stock';
  return stock <= LOW_STOCK ? `Only ${stock} left` : 'In stock';
};

export const BuyBox: React.FC<{ product: ProductType }> = ({
  product,
}) => {
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  const soldOut = product.countInStock === 0;

  return (
    <Stack spacing={2}>
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: 'baseline' }}
      >
        <Typography component="p" variant="h4">
          {formatMoney(product.price)}
        </Typography>
        <Typography>{stockText(product.countInStock)}</Typography>
      </Stack>
      <Stack direction="row" spacing={1.5}>
        {!soldOut && (
          <QuantitySelect
            id="quantity"
            label="Quantity"
            stock={product.countInStock}
            value={quantity}
            onChange={setQuantity}
          />
        )}
        <Button
          variant="contained"
          size="large"
          fullWidth
          disabled={soldOut}
          onClick={() =>
            navigate(`/cart/${product._id}?qty=${quantity}`)
          }
        >
          {soldOut ? 'Sold out' : 'Add to cart'}
        </Button>
      </Stack>
    </Stack>
  );
};
