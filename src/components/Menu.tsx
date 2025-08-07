import React from 'react';
import { NavLink } from 'react-router-dom';
import classNames from 'classnames';

interface MenuItem {
  label: string;
  path: string;
  icon?: React.ReactNode;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                classNames('flex items-center p-2 text-gray-700 hover:bg-gray-100 rounded-md', {
                  'bg-gray-200': isActive,
                })
              }
              aria-label={item.label}
            >
              {item.icon && <span className="mr-2">{item.icon}</span>}
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
