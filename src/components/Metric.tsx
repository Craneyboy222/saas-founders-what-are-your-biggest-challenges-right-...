import React from 'react';

interface MetricProps {
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease';
}

const Metric: React.FC<MetricProps> = ({ label, value, change, changeType }) => {
  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <p className="text-sm font-medium text-gray-500 truncate">{label}</p>
      <p className="mt-1 text-3xl font-semibold text-gray-900">{value}</p>
      <p className={`mt-1 text-sm text-${changeType === 'increase' ? 'green' : 'red'}-600`}> 
        {changeType === 'increase' ? '+' : '-'}{change}%
      </p>
    </div>
  );
};

export default Metric;