import React from 'react';
import { Line } from 'react-chartjs-2';
import type { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
  loading?: boolean;
  error?: string;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options, loading, error }) => {
  if (loading) return <div className="flex justify-center items-center">Loading...</div>;
  if (error) return <div role="alert" className="text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-lg mx-auto">
      <Line data={data} options={options} aria-label="Area Chart displaying task progress" role="img" />
    </div>
  );
};

export default AreaChart;
