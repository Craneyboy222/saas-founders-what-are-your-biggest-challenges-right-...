import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserProfile, updateUserProfile } from '../store/profileSlice';
import { RootState } from '../store';
import { UserProfileForm } from '../components';

const ProfilePage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error, profile } = useSelector((state: RootState) => state.profile);

  React.useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  const handleUpdateProfile = (profileData: any) => {
    dispatch(updateUserProfile(profileData));
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className=\