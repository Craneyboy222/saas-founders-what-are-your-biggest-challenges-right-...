import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminOrders } from '../../store/adminSlice';
import { RootState } from '../../store';
import { AdminOrderList } from '../../components';

const AdminOrdersPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, orders } = useSelector((state: RootState) => state.adminOrders);

  React.useEffect(() => {
    dispatch(fetchAdminOrders());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\