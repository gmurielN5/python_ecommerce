import { Link } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import { categoryPath } from '../lib/paths';
import { CATEGORIES } from '../theme/categories';
import { IMAGE_RATIO } from '../theme/tokens';
import { Image } from '../ui';

const Panels = styled('nav')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  marginTop: theme.spacing(6),
  [theme.breakpoints.up('md')]: {
    display: 'flex',
    height: 'clamp(420px, 62vh, 680px)',
  },
}));

const PanelLink = styled(Link)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  aspectRatio: IMAGE_RATIO,
  overflow: 'hidden',
  color: theme.palette.common.white,
  textDecoration: 'none',
  '&:focus-visible': {
    outlineColor: theme.palette.common.white,
    outlineOffset: -6,
  },
  [theme.breakpoints.up('md')]: {
    flex: '1 1 0',
    minWidth: 0,
    aspectRatio: 'auto',
    transition: theme.transitions.create('flex-grow', {
      duration: theme.transitions.duration.complex,
      easing: theme.transitions.easing.easeOut,
    }),
    '&:hover, &:focus-visible': { flexGrow: 1.7 },
  },
}));

export const CategoryPanels: React.FC = () => (
  <Panels aria-label="Shop by category">
    {CATEGORIES.map(({ name, color, line, image }) => (
      <PanelLink
        key={name}
        to={categoryPath(name)}
        style={{ backgroundColor: color }}
      >
        <Image
          src={image}
          alt=""
          focus="50% 40%"
          sx={{ flex: '1 1 0', minHeight: 0 }}
        />
        <Box sx={{ p: { xs: 1.5, md: 3 } }}>
          <Typography component="span" variant="h4">
            {name}
          </Typography>
          <Typography variant="body2" noWrap>
            {line}
          </Typography>
        </Box>
      </PanelLink>
    ))}
  </Panels>
);
