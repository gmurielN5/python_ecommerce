import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '../store/hooks';

import {
  selectProducts,
  selectLoading,
  selectError,
  selectProduct,
  clearProduct,
  selectPage,
  selectPages,
  ProductType,
} from '../store/products/productsSlice';

import {
  listProducts,
  deleteProduct,
  createProduct,
} from '../store/products/productActions';

import { Button } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';

import { formatMoney } from '../lib/money';
import { Paginate } from '../components/Paginate';
import { ProductName } from '../components/ProductName';
import { RowActions } from '../components/RowActions';
import { AsyncContent, Column, DataTable, Page } from '../ui';

const ProductsListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const productInfo = useAppSelector(selectProduct);
  const loading = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);
  const page = useAppSelector(selectPage);
  const pages = useAppSelector(selectPages);

  const location = useLocation();
  const navigate = useNavigate();

  const keyword = location.search;

  useEffect(() => {
    dispatch(clearProduct());
    dispatch(listProducts(keyword));
  }, [dispatch, keyword]);

  useEffect(() => {
    if (productInfo) {
      navigate(`/admin/product/${productInfo._id}/edit`);
    }
  }, [productInfo, navigate]);

  const columns: Column<ProductType>[] = [
    { header: 'ID', cell: (product) => product._id },
    {
      header: 'Product',
      cell: (product) => <ProductName product={product} />,
    },
    { header: 'Category', cell: (product) => product.category },
    {
      header: 'Price',
      align: 'right',
      cell: (product) => formatMoney(product.price),
    },
    {
      header: 'Stock',
      align: 'right',
      cell: (product) => product.countInStock,
    },
    {
      header: '',
      align: 'right',
      cell: ({ _id, name }) => (
        <RowActions
          name={name}
          editPath={`/admin/product/${_id}/edit`}
          onDelete={() => dispatch(deleteProduct(_id))}
        />
      ),
    },
  ];

  return (
    <Page
      title="Products"
      action={
        <Button
          variant="contained"
          onClick={() => dispatch(createProduct())}
          startIcon={<AddIcon />}
        >
          Create Product
        </Button>
      }
    >
      <AsyncContent loading={loading} error={error}>
        <DataTable columns={columns} rows={products} />
        <Paginate pages={pages} page={page} />
      </AsyncContent>
    </Page>
  );
};

export default ProductsListPage;
