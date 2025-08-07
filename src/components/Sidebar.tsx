import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="bg-gray-200 w-64 min-h-full p-4">
      <nav aria-label="Sidebar Navigation">
        <ul>
          <li><Link to="/overview" className="block py-2 px-4 hover:bg-gray-300">Overview</Link></li>
          <li><Link to="/reports" className="block py-2 px-4 hover:bg-gray-300">Reports</Link></li>
          <li><Link to="/integrations" className="block py-2 px-4 hover:bg-gray-300">Integrations</Link></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;