import React from 'react';

type MetricProps = {
  label: string;
  value: number;
  trend: 'up' | 'down';
};

export const Metric: React.FC<MetricProps> = ({ label, value, trend }) => (
  <div className="bg-white p-4 shadow rounded-lg">
    <dl>
      <dt className="text-sm font-medium text-gray-500 truncate">
        {label}
      </dt>
      <dd className="mt-1 text-3xl font-semibold text-gray-900 flex items-center">
        {value}
        <span className={`ml-2 text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? '↑' : '↓'}
        </span>
      </dd>
    </dl>
  </div>
);

export default Metric;