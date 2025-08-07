import React, { useState } from 'react';
import classNames from 'classnames';

interface DropdownProps {
  label: string;
  items: { label: string; onClick: () => void }[];
}

const Dropdown: React.FC<DropdownProps> = ({ label, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <div className="relative inline-block">
      <button
        className="px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-300"
        onClick={toggleOpen}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {label}
      </button>
      <ul
        className={classNames(
          'absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10',
          { hidden: !isOpen }
        )}
        role="menu"
        aria-orientation="vertical"
        aria-labelledby="options-menu"
      >
        {items.map((item, index) => (
          <li key={index} role="menuitem">
            <button
              className="block px-4 py-2 w-full text-left text-gray-700 hover:bg-gray-100"
              onClick={item.onClick}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dropdown;
