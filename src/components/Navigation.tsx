import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-100 p-4">
      <div className="container mx-auto">
        <ul className="flex space-x-4">
          <li><NavLink to="/dashboard" activeClassName="font-bold">Dashboard</NavLink></li>
          <li><NavLink to="/calendar" activeClassName="font-bold">Calendar</NavLink></li>
          <li><NavLink to="/tasks" activeClassName="font-bold">Tasks</NavLink></li>
          <li><NavLink to="/messages" activeClassName="font-bold">Messages</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
