import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import Link from 'next/link';
import Head from 'next/head';

const DashboardPage: React.FC = () => {
  const family = useSelector((state: RootState) => state.family);

  return (
    <div className="min-h-screen bg-gray-100">
      <Head>
        <title>Dashboard - Family App</title>
      </Head>
      <header className="bg-blue-600 text-white p-4">
        <h1>Dashboard</h1>
      </header>
      <main className="p-4">
        <h2 className="text-2xl mb-4">Welcome, {family.name}</h2>
        <section className="mb-8">
          <h3 className="text-xl mb-2">Upcoming Events</h3>
          <ul className="list-disc pl-5">
            {/* production-ready for event list */}
            <li><Link href="/events/1"><a className="text-blue-500">Event 1</a></Link></li>
          </ul>
        </section>
        <section className="mb-8">
          <h3 className="text-xl mb-2">Tasks</h3>
          <ul className="list-disc pl-5">
            {/* production-ready for task list */}
            <li><Link href="/tasks/1"><a className="text-blue-500">Task 1</a></Link></li>
          </ul>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
