import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Typography } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectError,
  selectLoading,
  selectPage,
  selectPages,
  selectProducts,
} from '../store/products/productsSlice';
import { listProducts } from '../store/products/productActions';

import { findCategory } from '../theme/categories';
import { CategoryBanner } from '../components/CategoryBanner';
import { CategoryPanels } from '../components/CategoryPanels';
import { Paginate } from '../components/Paginate';
import {
  ProductGrid,
  ProductGridSkeleton,
} from '../components/ProductGrid';
import { TopRated } from '../components/TopRated';
import { Columns, EmptyState, Message, Section } from '../ui';

const Welcome: React.FC = () => (
  <>
    <Section compact>
      <Columns align="end">
        <Typography component="h1" variant="h1">
          Skincare and scent for every day
        </Typography>
        <Typography variant="lead" color="textSecondary">
          Eight simple things for your skin and your home. No ten-step
          routine required.
        </Typography>
      </Columns>
    </Section>
    <CategoryPanels />
    <TopRated />
  </>
);

const ProductResults: React.FC = () => {
  const products = useAppSelector(selectProducts);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);
  const page = useAppSelector(selectPage);
  const pages = useAppSelector(selectPages);

  if (error) {
    return (
      <Message severity="error">
        We couldn’t load the products. Refresh the page to try again.
      </Message>
    );
  }
  if (products.length) {
    return (
      <>
        <ProductGrid products={products} loading={loading} />
        <Paginate page={page} pages={pages} />
      </>
    );
  }
  if (loading) {
    return <ProductGridSkeleton />;
  }
  return (
    <EmptyState
      message="No products match. Try a broader word, such as “serum” or “candle”."
      action={{ label: 'See all products', to: '/' }}
    />
  );
};

const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { search } = useLocation();

  const params = new URLSearchParams(search);
  const keyword = params.get('keyword');
  const category = findCategory(params.get('category'));

  useEffect(() => {
    dispatch(listProducts(search));
  }, [dispatch, search]);

  if (keyword) {
    return (
      <main>
        <Section
          title={`Results for “${keyword}”`}
          level="h1"
          compact
        >
          <ProductResults />
        </Section>
      </main>
    );
  }

  if (category) {
    return (
      <main>
        <CategoryBanner category={category} />
        <Section compact>
          <ProductResults />
        </Section>
      </main>
    );
  }

  return (
    <main>
      <Welcome />
      <Section title="The collection">
        <ProductResults />
      </Section>
    </main>
  );
};

export default HomePage;
