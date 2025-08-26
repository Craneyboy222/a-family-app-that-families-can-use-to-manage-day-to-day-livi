import React from 'react';
import { Bar } from 'react-chartjs-2';

type BarChartProps = {
  data: any;
  options?: any;
};

export const BarChart: React.FC<BarChartProps> = ({ data, options }) => (
  <div className="p-4 bg-white shadow rounded-lg">
    <Bar data={data} options={options} />
  </div>
);

export default BarChart;