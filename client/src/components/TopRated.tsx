import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Stack } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import { listTopProducts } from '../store/products/productActions';
import { selectTopRated } from '../store/products/productsSlice';

import { formatMoney } from '../lib/money';
import { productPath } from '../lib/paths';
import { Carousel, Section, Split } from '../ui';
import { ProductIntro } from './ProductIntro';

export const TopRated: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectTopRated);

  useEffect(() => {
    dispatch(listTopProducts());
  }, [dispatch]);

  if (!products.length) {
    return null;
  }

  return (
    <Section title="Top rated">
      <Carousel label="Top rated products">
        {products.map((product) => (
          <Split
            key={product._id}
            image={product.image}
            size="feature"
          >
            <Stack spacing={3} sx={{ alignItems: 'flex-start' }}>
              <ProductIntro product={product} heading="h3" />
              <Button
                component={Link}
                to={productPath(product._id)}
                aria-label={`Shop ${product.name}`}
                variant="contained"
                size="large"
              >
                Shop for {formatMoney(product.price)}
              </Button>
            </Stack>
          </Split>
        ))}
      </Carousel>
    </Section>
  );
};
