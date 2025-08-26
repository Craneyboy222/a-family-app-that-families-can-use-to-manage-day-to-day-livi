import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-200 p-4">
      <ul>
        <li><NavLink to="/profile" activeClassName="font-bold">Profile</NavLink></li>
        <li><NavLink to="/settings" activeClassName="font-bold">Settings</NavLink></li>
        <li><NavLink to="/photos" activeClassName="font-bold">Photos</NavLink></li>
        <li><NavLink to="/documents" activeClassName="font-bold">Documents</NavLink></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
