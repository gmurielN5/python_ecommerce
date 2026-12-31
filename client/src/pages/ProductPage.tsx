import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Stack } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectError,
  selectProduct,
  selectProducts,
} from '../store/products/productsSlice';
import {
  listProducts,
  productDetails,
} from '../store/products/productActions';

import { BuyBox } from '../components/BuyBox';
import { ProductGrid } from '../components/ProductGrid';
import { ProductIntro } from '../components/ProductIntro';
import { Reviews } from '../components/Reviews';
import { EmptyState, Loader, Page, Section, Split } from '../ui';

const MAX_SUGGESTIONS = 4;

const ProductPage: React.FC = () => {
  const id = Number(useParams<{ id: string }>().id);

  const dispatch = useAppDispatch();
  const product = useAppSelector(selectProduct);
  const error = useAppSelector(selectError);
  const suggestions = useAppSelector(selectProducts)
    .filter((other) => other._id !== id)
    .slice(0, MAX_SUGGESTIONS);

  useEffect(() => {
    dispatch(productDetails(id));
  }, [dispatch, id]);

  useEffect(() => {
    dispatch(listProducts(''));
  }, [dispatch]);

  if (product?._id !== id) {
    return error ? (
      <Page title="Product not found">
        <EmptyState
          message="It may have been removed from the shop."
          action={{ label: 'See all products', to: '/' }}
        />
      </Page>
    ) : (
      <Loader />
    );
  }

  return (
    // The key resets the quantity and review when the product changes
    <main key={id}>
      <Split image={product.image} alt={product.name} size="hero">
        <Stack spacing={4}>
          <ProductIntro product={product} heading="h1" />
          <BuyBox product={product} />
        </Stack>
      </Split>
      <Reviews product={product} />
      {suggestions.length > 0 && (
        <Section title="More from Elem">
          <ProductGrid products={suggestions} />
        </Section>
      )}
    </main>
  );
};

export default ProductPage;
