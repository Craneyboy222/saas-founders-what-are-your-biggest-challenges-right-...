import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input type="radio" name={name} className="form-radio h-4 w-4 text-indigo-600 transition duration-150 ease-in-out" {...props} />
      <label className="ml-2 block text-sm text-gray-900" htmlFor={props.id}>{label}</label>
    </div>
  );
};

export default Radio;
