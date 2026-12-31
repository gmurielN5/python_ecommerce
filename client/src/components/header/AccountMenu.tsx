import { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Menu, MenuItem } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';

import { ADMIN_LINKS, useAccount } from '../../hooks/useAccount';

const Dropdown: React.FC<{ label: string; children: ReactNode }> = ({
  label,
  children,
}) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const close = () => setAnchor(null);

  return (
    <>
      <Button
        color="inherit"
        endIcon={<KeyboardArrowDown />}
        aria-haspopup="menu"
        aria-expanded={Boolean(anchor)}
        onClick={(e) => setAnchor(e.currentTarget)}
      >
        {label}
      </Button>
      {/* Choosing any item also closes the menu */}
      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={close}
        onClick={close}
      >
        {children}
      </Menu>
    </>
  );
};

export const AccountMenu: React.FC = () => {
  const { user, logOut } = useAccount();

  if (!user) {
    return (
      <Button color="inherit" component={Link} to="/login">
        Login
      </Button>
    );
  }

  return (
    <>
      <Dropdown label={user.name}>
        <MenuItem component={Link} to="/profile">
          Profile
        </MenuItem>
        <MenuItem onClick={logOut}>Logout</MenuItem>
      </Dropdown>
      {user.isAdmin && (
        <Dropdown label="Admin">
          {ADMIN_LINKS.map(({ label, to }) => (
            <MenuItem key={to} component={Link} to={to}>
              {label}
            </MenuItem>
          ))}
        </Dropdown>
      )}
    </>
  );
};
