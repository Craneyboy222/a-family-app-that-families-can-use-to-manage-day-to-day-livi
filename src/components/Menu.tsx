import React from 'react';
import { FaHome, FaCalendarAlt, FaTasks, FaShoppingCart, FaComments, FaImage } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

const Menu: React.FC = () => {
  return (
    <nav className="flex flex-col space-y-2">
      <NavLink to="/home" className="flex items-center p-2 text-gray-700 hover:bg-gray-200 rounded-md">
        <FaHome className="mr-2" /> Home
      </NavLink>
      <NavLink to="/calendar" className="flex items-center p-2 text-gray-700 hover:bg-gray-200 rounded-md">
        <FaCalendarAlt className="mr-2" /> Calendar
      </NavLink>
      <NavLink to="/tasks" className="flex items-center p-2 text-gray-700 hover:bg-gray-200 rounded-md">
        <FaTasks className="mr-2" /> Tasks
      </NavLink>
      <NavLink to="/shopping-list" className="flex items-center p-2 text-gray-700 hover:bg-gray-200 rounded-md">
        <FaShoppingCart className="mr-2" /> Shopping List
      </NavLink>
      <NavLink to="/chat" className="flex items-center p-2 text-gray-700 hover:bg-gray-200 rounded-md">
        <FaComments className="mr-2" /> Chat
      </NavLink>
      <NavLink to="/photos" className="flex items-center p-2 text-gray-700 hover:bg-gray-200 rounded-md">
        <FaImage className="mr-2" /> Photos
      </NavLink>
    </nav>
  );
};

export default Menu;