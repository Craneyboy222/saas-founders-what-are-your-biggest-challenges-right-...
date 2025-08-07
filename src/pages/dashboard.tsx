import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboardData } from '../store/dashboardSlice';
import { RootState } from '../store';
import { Sidebar, AnalyticsOverview, RecentCampaigns } from '../components';

const DashboardPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, data } = useSelector((state: RootState) => state.dashboard);

  React.useEffect(() => {
    dispatch(fetchDashboardData());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\