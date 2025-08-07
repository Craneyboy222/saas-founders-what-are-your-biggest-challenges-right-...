import React from 'react';

interface RatingProps {
  value: number;
  onChange: (newValue: number) => void;
  max?: number;
}

const Rating: React.FC<RatingProps> = ({ value, onChange, max = 5 }) => {
  return (
    <div role="radiogroup" aria-label="Rating Component">
      {[...Array(max)].map((_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i + 1)}
          aria-checked={value > i}
          className={value > i ? 'text-yellow-500' : 'text-gray-400'}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default Rating;
