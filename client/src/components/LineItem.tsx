import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Box, Stack, Typography } from '@mui/material';

import { formatMoney } from '../lib/money';
import { productPath } from '../lib/paths';
import { Thumbnail } from '../ui';

type LineItemProps = {
  item: {
    name: string;
    image: string;
    price: number;
    quantity: number;
  };
  /** Missing when the product has been deleted since */
  productId: number | null;
  size?: 'medium' | 'large';
  children?: ReactNode;
};

export const LineItem: React.FC<LineItemProps> = ({
  item,
  productId,
  size,
  children,
}) => (
  <Stack component="li" direction="row" spacing={2}>
    <Thumbnail src={item.image} size={size} />
    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
      <Typography variant="h6" component="p">
        {productId ? (
          <Link to={productPath(productId)}>{item.name}</Link>
        ) : (
          item.name
        )}
      </Typography>
      <Typography variant="body2" color="textSecondary" gutterBottom>
        {item.quantity} × {formatMoney(item.price)}
      </Typography>
      {children}
    </Box>
    <Typography variant="price">
      {formatMoney(item.quantity * item.price)}
    </Typography>
  </Stack>
);
