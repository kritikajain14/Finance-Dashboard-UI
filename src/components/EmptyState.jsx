import React from 'react';

const EmptyState = ({ title, message, icon }) => {
  return (
    <div className="empty-state">
      <div className="text-6xl mb-4">{icon || '📭'}</div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-sm">{message}</p>
    </div>
  );
};

export default EmptyState;