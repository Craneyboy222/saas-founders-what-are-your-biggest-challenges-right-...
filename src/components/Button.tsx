import React from 'react';

interface ButtonProps {
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ type = 'button', onClick, children, disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`py-2 px-4 rounded ${disabled ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'} text-white`}
    >
      {children}
    </button>
  );
};

export default Button;