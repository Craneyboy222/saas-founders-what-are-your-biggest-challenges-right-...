import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/authSlice';
import { RootState } from '../store';
import { LoginForm } from '../components';

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const handleLogin = (email: string, password: string) => {
    dispatch(loginUser({ email, password }));
  };

  return (
    <div className=\