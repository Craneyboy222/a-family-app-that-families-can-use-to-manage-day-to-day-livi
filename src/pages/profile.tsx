import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Head from 'next/head';

const ProfilePage: React.FC = () => {
  const user = useSelector((state: RootState) => state.user);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Profile - Family App</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1>Your Profile</h1>
      </header>
      <main className="p-4">
        <div className="bg-white p-6 rounded shadow-md">
          <h2 className="text-2xl mb-4">Profile Information</h2>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          {/* Add more user profile information here */}
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
