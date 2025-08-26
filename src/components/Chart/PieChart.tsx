import React from 'react';
import { Pie } from 'react-chartjs-2';
import type { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
  loading?: boolean;
  error?: string;
}

const PieChart: React.FC<PieChartProps> = ({ data, options, loading, error }) => {
  if (loading) return <div className="flex justify-center items-center">Loading...</div>;
  if (error) return <div role="alert" className="text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-lg mx-auto">
      <Pie data={data} options={options} aria-label="Pie Chart displaying family data" role="img" />
    </div>
  );
};

export default PieChart;
