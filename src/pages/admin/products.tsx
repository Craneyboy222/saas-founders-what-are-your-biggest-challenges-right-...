import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminProducts } from '../../store/adminSlice';
import { RootState } from '../../store';
import { AdminProductList } from '../../components';

const AdminProductsPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, products } = useSelector((state: RootState) => state.adminProducts);

  React.useEffect(() => {
    dispatch(fetchAdminProducts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\