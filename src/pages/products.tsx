import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../store/productSlice';
import { RootState } from '../store';
import { ProductList } from '../components';

const ProductsPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, products } = useSelector((state: RootState) => state.products);

  React.useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\