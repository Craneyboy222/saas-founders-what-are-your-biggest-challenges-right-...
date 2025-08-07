import React, { useEffect } from 'react';
import classNames from 'classnames';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, duration = 5000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const toastClasses = classNames('p-4 rounded-md shadow-lg fixed top-5 right-5', {
    'bg-green-500 text-white': type === 'success',
    'bg-red-500 text-white': type === 'error',
    'bg-blue-500 text-white': type === 'info',
  });

  return (
    <div className={toastClasses} role="alert">
      {message}
    </div>
  );
};

export default Toast;
