import React from 'react';

const KPICard = ({ label, value, color }) => {
  const colorClasses = {
    primary: 'text-primary',
    positive: 'text-positive',
    negative: 'text-negative',
    warning: 'text-warning'
  };
  
  return (
    <div className="metric-card">
      <div className="text-text-secondary text-xs mb-2">{label}</div>
      <div className={`text-2xl font-semibold ${colorClasses[color]}`}>{value}</div>
    </div>
  );
};

export default KPICard;