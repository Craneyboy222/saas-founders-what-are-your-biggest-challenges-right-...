import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation">
      <ul className="flex space-x-4">
        <li><Link to="/dashboard" className="hover:text-blue-300">Dashboard</Link></li>
        <li><Link to="/campaigns" className="hover:text-blue-300">Campaigns</Link></li>
        <li><Link to="/customers" className="hover:text-blue-300">Customers</Link></li>
        <li><Link to="/settings" className="hover:text-blue-300">Settings</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;