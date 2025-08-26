import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

const HomePage: React.FC = () => {
  const router = useRouter();
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  React.useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Family App</title>
        <meta name="description" content="Enterprise-grade family management application." />
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1>Welcome to Family App</h1>
      </header>
      <main className="p-4">
        <h2 className="text-2xl">Features</h2>
        <ul className="list-disc pl-5">
          <li>User Authentication and Authorization</li>
          <li>Family Member Profiles</li>
          <li>Shared Calendar with Event Notifications</li>
          <li>Task and Chore Management</li>
          <li>Shopping List and Budget Tracker</li>
          <li>Family Chat and Messaging</li>
          <li>Photo and Memory Sharing</li>
          <li>Parental Controls and Privacy Settings</li>
          <li>Location Sharing and Alerts</li>
          <li>Resource and Document Sharing</li>
        </ul>
        <Link href="/dashboard">
          <a className="text-blue-500 underline">Go to Dashboard</a>
        </Link>
      </main>
    </div>
  );
};

export default HomePage;
