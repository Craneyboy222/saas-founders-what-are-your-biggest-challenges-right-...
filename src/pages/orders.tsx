import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOrders } from '../store/orderSlice';
import { RootState } from '../store';
import { OrderList } from '../components';

const OrdersPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, orders } = useSelector((state: RootState) => state.orders);

  React.useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\