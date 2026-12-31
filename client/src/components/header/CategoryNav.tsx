import { Link, useLocation } from 'react-router-dom';
import { Button, Stack } from '@mui/material';

import { categoryPath } from '../../lib/paths';
import { CATEGORIES } from '../../theme/categories';

export const CategoryNav: React.FC = () => {
  const { pathname, search } = useLocation();
  const current =
    pathname === '/' && new URLSearchParams(search).get('category');

  return (
    <Stack
      component="nav"
      direction="row"
      spacing={0.5}
      aria-label="Categories"
    >
      {CATEGORIES.map(({ name, color, tint }) => (
        <Button
          key={name}
          color="inherit"
          component={Link}
          to={categoryPath(name)}
          aria-current={name === current ? 'page' : undefined}
          sx={{
            '&:hover': { bgcolor: tint },
            '&[aria-current]': {
              bgcolor: color,
              color: 'common.white',
            },
          }}
        >
          {name}
        </Button>
      ))}
    </Stack>
  );
};
