import { Container, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import { CategoryInfo } from '../theme/categories';
import { Image } from '../ui';

const Banner = styled('header')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)',
  // A fixed row, so that the image can't make it taller
  gridTemplateRows: '100%',
  height: 180,
  color: theme.palette.common.white,
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    height: 300,
  },
}));

export const CategoryBanner: React.FC<{ category: CategoryInfo }> = ({
  category,
}) => (
  <Banner style={{ backgroundColor: category.color }}>
    <Container sx={{ alignSelf: 'center' }}>
      <Typography component="h1" variant="h1">
        {category.name}
      </Typography>
      <Typography variant="lead">{category.line}</Typography>
    </Container>
    <Image src={category.image} alt="" focus="50% 58%" />
  </Banner>
);
