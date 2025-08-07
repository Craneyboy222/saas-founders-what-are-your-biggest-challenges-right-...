import React from 'react';
import { useForm } from 'react-hook-form';

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log('Search criteria:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\