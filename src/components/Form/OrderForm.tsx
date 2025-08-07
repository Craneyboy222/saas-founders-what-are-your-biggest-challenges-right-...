import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  customerName: yup.string().required('Customer name is required'),
  product: yup.string().required('Product is required'),
  quantity: yup.number().typeError('Quantity must be a number').positive('Quantity must be positive').integer('Quantity must be an integer').required('Quantity is required')
});

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\