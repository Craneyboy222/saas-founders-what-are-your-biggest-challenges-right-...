import React from 'react';

interface SortOption {
  value: string;
  label: string;
}

interface SortProps {
  options: SortOption[];
  selected: string;
  onChange: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selected, onChange }) => {
  return (
    <div aria-label="Sort Component">
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Sort Options"
        className="border p-2 rounded"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;
