import { Link } from 'react-router-dom';
import {
  AppBar,
  Badge,
  Box,
  Container,
  IconButton,
  Toolbar,
} from '@mui/material';
import { ShoppingBagOutlined } from '@mui/icons-material';

import { useAppSelector } from '../../store/hooks';
import { selectCart } from '../../store/cart/cartSlice';
import { plural } from '../../lib/plural';
import { Logo } from '../Logo';
import { AccountMenu } from './AccountMenu';
import { CategoryNav } from './CategoryNav';
import { MobileMenu } from './MobileMenu';
import { Search } from './Search';

const wideOnly = {
  display: { xs: 'none', md: 'flex' },
  alignItems: 'center',
  gap: 1,
};
const phoneOnly = { display: { md: 'none' } };

const CartButton: React.FC = () => {
  const count = useAppSelector(selectCart).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <IconButton
      color="inherit"
      component={Link}
      to="/cart"
      aria-label={`Cart, ${plural(count, 'item')}`}
    >
      <Badge badgeContent={count} color="primary">
        <ShoppingBagOutlined />
      </Badge>
    </IconButton>
  );
};

export const Header: React.FC = () => (
  <AppBar>
    <Container maxWidth="xl">
      <Toolbar disableGutters sx={{ gap: { xs: 0.5, md: 2 } }}>
        <Logo />
        <Box sx={wideOnly}>
          <CategoryNav />
        </Box>
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={wideOnly}>
          <Search />
          <AccountMenu />
        </Box>
        <CartButton />
        <Box sx={phoneOnly}>
          <MobileMenu />
        </Box>
      </Toolbar>
    </Container>
  </AppBar>
);
