import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const alertClasses = classNames('p-4 rounded-md shadow-md', {
    'bg-green-100 text-green-800': type === 'success',
    'bg-red-100 text-red-800': type === 'error',
    'bg-yellow-100 text-yellow-800': type === 'warning',
    'bg-blue-100 text-blue-800': type === 'info',
  });

  return (
    <div className={alertClasses} role="alert">
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          aria-label="Close alert"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default Alert;
