import React from 'react';

export const LoadingSpinner = () => <div className="spinner">Loading...</div>;

export const ErrorMessage = ({ message }: { message: string }) => (
  <div className="error-message">{message}</div>
);