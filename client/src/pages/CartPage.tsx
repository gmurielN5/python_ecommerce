import { useEffect } from 'react';
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cart/cartActions';
import {
  removeItem,
  selectCart,
  selectCartError,
} from '../store/cart/cartSlice';

import { Button, Stack, Typography } from '@mui/material';

import {
  calculateTotals,
  FREE_DELIVERY_ABOVE,
} from '../lib/checkout';
import { formatMoney } from '../lib/money';
import { LineItem } from '../components/LineItem';
import { QuantitySelect } from '../components/QuantitySelect';
import {
  Columns,
  DividedList,
  EmptyState,
  Message,
  Page,
  Panel,
} from '../ui';

const CartPage: React.FC = () => {
  const { search } = useLocation();
  const { id } = useParams<{ id: string }>();
  const qty = Number(new URLSearchParams(search).get('qty')) || 1;

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cartItems = useAppSelector(selectCart);
  const error = useAppSelector(selectCartError);

  useEffect(() => {
    if (id) {
      dispatch(addToCart({ id: Number(id), quantity: qty }));
    }
  }, [id, qty, dispatch]);

  const { itemsPrice } = calculateTotals(cartItems);
  const deliveryNote =
    itemsPrice > FREE_DELIVERY_ABOVE
      ? 'Delivery is free on this order.'
      : `Delivery is free on orders over ${formatMoney(FREE_DELIVERY_ABOVE)}.`;

  const removeHandler = (itemId: number) => {
    dispatch(removeItem(itemId));
    // Reloading /cart/1 would add the item again
    navigate('/cart', { replace: true });
  };

  if (cartItems.length === 0) {
    return (
      <Page title="Your cart">
        {error && <Message severity="error">{error}</Message>}
        <EmptyState
          message="There’s nothing in here yet."
          action={{ label: 'Browse the collection', to: '/' }}
        />
      </Page>
    );
  }

  return (
    <Page title="Your cart">
      {error && <Message severity="error">{error}</Message>}
      <Columns>
        <DividedList>
          {cartItems.map((item) => (
            <LineItem
              key={item._id}
              item={item}
              productId={item._id}
              size="large"
            >
              <Stack direction="row" spacing={1}>
                <QuantitySelect
                  id={`quantity-${item._id}`}
                  label={`Quantity of ${item.name}`}
                  hideLabel
                  stock={item.countInStock}
                  value={item.quantity}
                  onChange={(quantity) =>
                    dispatch(addToCart({ id: item._id, quantity }))
                  }
                />
                <Button
                  size="small"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => removeHandler(item._id)}
                >
                  Remove
                </Button>
              </Stack>
            </LineItem>
          ))}
        </DividedList>
        <Panel title="Subtotal" sticky>
          <Typography variant="h3" component="p">
            {formatMoney(itemsPrice)}
          </Typography>
          <Typography color="textSecondary">
            {deliveryNote} Tax is added at checkout.
          </Typography>
          <Button
            component={Link}
            to="/shipping"
            variant="contained"
            size="large"
          >
            Check out
          </Button>
        </Panel>
      </Columns>
    </Page>
  );
};

export default CartPage;
