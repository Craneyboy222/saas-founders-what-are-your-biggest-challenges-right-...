import React from 'react';

interface FilterOption {
  value: string;
  label: string;
}

interface FilterProps {
  options: FilterOption[];
  selected: string | null;
  onChange: (value: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selected, onChange }) => {
  return (
    <div aria-label="Filter Component">
      {options.map(option => (
        <div key={option.value} className="flex items-center">
          <input
            type="radio"
            id={option.value}
            name="filter"
            value={option.value}
            checked={selected === option.value}
            onChange={() => onChange(option.value)}
            aria-checked={selected === option.value}
          />
          <label htmlFor={option.value} className="ml-2">
            {option.label}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Filter;
