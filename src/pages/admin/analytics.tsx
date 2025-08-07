import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminAnalytics } from '../../store/adminSlice';
import { RootState } from '../../store';
import { AdminAnalyticsOverview } from '../../components';

const AdminAnalyticsPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, analytics } = useSelector((state: RootState) => state.adminAnalytics);

  React.useEffect(() => {
    dispatch(fetchAdminAnalytics());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\