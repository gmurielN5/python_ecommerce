import { Button } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cart/cartActions';
import { selectCart } from '../store/cart/cartSlice';
import { ProductType } from '../store/products/productsSlice';

export const AddToCartButton: React.FC<{ product: ProductType }> = ({
  product,
}) => {
  const dispatch = useAppDispatch();
  const cartItem = useAppSelector(selectCart).find(
    (item) => item._id === product._id
  );
  const inCart = cartItem?.quantity ?? 0;

  return (
    <Button
      size="small"
      variant="outlined"
      aria-label={`Add ${product.name} to cart`}
      disabled={inCart >= product.countInStock}
      onClick={() =>
        dispatch(addToCart({ id: product._id, quantity: inCart + 1 }))
      }
    >
      {inCart ? `Add (${inCart} in cart)` : 'Add'}
    </Button>
  );
};
