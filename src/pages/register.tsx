import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../store/authSlice';
import { RootState } from '../store';
import { RegistrationForm } from '../components';

const RegisterPage: React.FC = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const handleRegister = (name: string, email: string, password: string) => {
    dispatch(registerUser({ name, email, password }));
  };

  return (
    <div className=\