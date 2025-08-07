import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOrderById } from '../../store/orderSlice';
import { RootState } from '../../store';
import { useParams } from 'react-router-dom';
import { OrderDetail } from '../../components';

const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { loading, error, order } = useSelector((state: RootState) => state.orderDetail);

  React.useEffect(() => {
    if (id) {
      dispatch(fetchOrderById(id));
    }
  }, [dispatch, id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\