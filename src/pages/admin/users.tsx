import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAdminUsers } from '../../store/adminSlice';
import { RootState } from '../../store';
import { AdminUserList } from '../../components';

const AdminUsersPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, users } = useSelector((state: RootState) => state.adminUsers);

  React.useEffect(() => {
    dispatch(fetchAdminUsers());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\