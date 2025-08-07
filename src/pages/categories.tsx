import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCategories } from '../store/categorySlice';
import { RootState } from '../store';
import { CategoryList } from '../components';

const CategoriesPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, categories } = useSelector((state: RootState) => state.categories);

  React.useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\