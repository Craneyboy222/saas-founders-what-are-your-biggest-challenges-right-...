import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProductById } from '../../store/productSlice';
import { RootState } from '../../store';
import { useParams } from 'react-router-dom';
import { ProductDetail } from '../../components';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { loading, error, product } = useSelector((state: RootState) => state.productDetail);

  React.useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [dispatch, id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\