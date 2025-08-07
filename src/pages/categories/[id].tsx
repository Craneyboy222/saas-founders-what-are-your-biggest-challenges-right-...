import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCategoryById } from '../../store/categorySlice';
import { RootState } from '../../store';
import { useParams } from 'react-router-dom';
import { CategoryDetail } from '../../components';

const CategoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();
  const { loading, error, category } = useSelector((state: RootState) => state.categoryDetail);

  React.useEffect(() => {
    if (id) {
      dispatch(fetchCategoryById(id));
    }
  }, [dispatch, id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\