import React from 'react';
import { Line } from 'react-chartjs-2';

type LineChartProps = {
  data: any;
  options?: any;
};

export const LineChart: React.FC<LineChartProps> = ({ data, options }) => (
  <div className="p-4 bg-white shadow rounded-lg">
    <Line data={data} options={options} />
  </div>
);

export default LineChart;