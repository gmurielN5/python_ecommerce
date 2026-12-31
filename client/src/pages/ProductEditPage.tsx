import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MenuItem, TextField } from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearProduct,
  ProductType,
  selectError,
  selectLoading,
  selectProduct,
} from '../store/products/productsSlice';
import {
  productDetails,
  updateProduct,
  uploadImage,
} from '../store/products/productActions';

import { useFields } from '../hooks/useFields';
import { CATEGORIES } from '../theme/categories';
import { AsyncContent, Form, ImageField, Page } from '../ui';

const ProductEditForm: React.FC<{ product: ProductType }> = ({
  product,
}) => {
  const { values, field } = useFields({
    name: product.name,
    price: String(product.price),
    brand: product.brand,
    countInStock: String(product.countInStock),
    category: product.category,
    description: product.description,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectLoading);

  // Keep a category the shop doesn't list until someone changes it
  const categories = new Set([
    ...CATEGORIES.map(({ name }) => name),
    product.category,
  ]);

  const submitHandler = () => {
    dispatch(
      updateProduct({
        ...values,
        _id: product._id,
        price: Number(values.price),
        countInStock: Number(values.countInStock),
        image: product.image,
        createdAt: product.createdAt,
      })
    );
    if (imageFile) {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('product_id', String(product._id));
      dispatch(uploadImage(formData));
    }
  };

  return (
    <Form
      onSubmit={submitHandler}
      submitLabel="Submit"
      disabled={loading}
    >
      <ImageField
        label="Change image"
        src={product.image}
        onSelect={setImageFile}
      />
      <TextField {...field('name')} required label="Name" />
      <TextField
        {...field('price')}
        required
        label="Price"
        type="number"
        slotProps={{ htmlInput: { min: 0, step: '0.01' } }}
      />
      <TextField {...field('brand')} required label="Brand" />
      <TextField
        {...field('countInStock')}
        required
        label="Stock"
        type="number"
        slotProps={{ htmlInput: { min: 0 } }}
      />
      <TextField
        {...field('category')}
        required
        select
        label="Category"
      >
        {[...categories].map((name) => (
          <MenuItem key={name} value={name}>
            {name}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        {...field('description')}
        required
        multiline
        rows={4}
        label="Description"
      />
    </Form>
  );
};

const ProductEditPage: React.FC = () => {
  const id = Number(useParams<{ id: string }>().id);

  const dispatch = useAppDispatch();
  const product = useAppSelector(selectProduct);
  const error = useAppSelector(selectError);
  const isLoaded = product?._id === id;

  useEffect(() => {
    if (!isLoaded) {
      dispatch(productDetails(id));
    }
  }, [dispatch, isLoaded, id]);

  return (
    <Page
      title="Edit Product"
      width="sm"
      action={
        <Link
          to="/admin/productlist"
          onClick={() => dispatch(clearProduct())}
        >
          Back to products
        </Link>
      }
    >
      <AsyncContent loading={!isLoaded && !error} error={error}>
        {product && (
          <ProductEditForm key={product._id} product={product} />
        )}
      </AsyncContent>
    </Page>
  );
};

export default ProductEditPage;
