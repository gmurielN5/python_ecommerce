import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Divider,
  Drawer,
  IconButton,
  MenuItem,
  MenuList,
  Stack,
  Typography,
} from '@mui/material';
import { Close, Menu as MenuIcon } from '@mui/icons-material';

import {
  ADMIN_LINKS,
  NavLink,
  useAccount,
} from '../../hooks/useAccount';
import { categoryPath } from '../../lib/paths';
import { CATEGORIES } from '../../theme/categories';
import { Search } from './Search';

const GUEST_LINKS: NavLink[] = [
  { label: 'Login', to: '/login' },
  { label: 'Register', to: '/register' },
];

export const MobileMenu: React.FC = () => {
  const [open, setOpen] = useState(false);
  const { user, logOut } = useAccount();
  const close = () => setOpen(false);

  const links = user
    ? [
        { label: 'Profile', to: '/profile' },
        ...(user.isAdmin ? ADMIN_LINKS : []),
      ]
    : GUEST_LINKS;

  return (
    <>
      <IconButton
        color="inherit"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </IconButton>
      <Drawer anchor="right" open={open} onClose={close}>
        <Stack spacing={1} sx={{ width: 'min(86vw, 340px)', p: 2 }}>
          <IconButton
            aria-label="Close menu"
            onClick={close}
            sx={{ alignSelf: 'flex-end' }}
          >
            <Close />
          </IconButton>
          <Search onSearch={close} />
          {/* Choosing any item also closes the menu */}
          <MenuList onClick={close}>
            {CATEGORIES.map(({ name, color }) => (
              <MenuItem
                key={name}
                component={Link}
                to={categoryPath(name)}
              >
                <Typography
                  variant="h5"
                  component="span"
                  color={color}
                >
                  {name}
                </Typography>
              </MenuItem>
            ))}
            <Divider />
            {links.map(({ label, to }) => (
              <MenuItem key={to} component={Link} to={to}>
                {label}
              </MenuItem>
            ))}
            {user && <MenuItem onClick={logOut}>Logout</MenuItem>}
          </MenuList>
        </Stack>
      </Drawer>
    </>
  );
};
