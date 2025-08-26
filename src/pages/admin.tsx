import { useEffect, useState } from 'react';
import AdminNavigation from '../components/AdminNavigation';

const AdminDashboard = () => {
  return (
    <div className="flex">
      <AdminNavigation />
      <div className="flex-grow p-4">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
        <p>Welcome to the admin dashboard. Use the navigation to manage users, products, orders, and view analytics.</p>
      </div>
    </div>
  );
};

export default AdminDashboard;