import React from 'react';

const LoadingSkeleton = ({ type }) => {
  if (type === 'dashboard') {
    return (
      <div className="space-y-6">
        <div className="grid-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="metric-card">
              <div className="skeleton h-3 w-20 mb-3" />
              <div className="skeleton h-8 w-32 mb-2" />
              <div className="skeleton h-3 w-24" />
            </div>
          ))}
        </div>
        <div className="grid-2">
          <div className="card"><div className="skeleton h-75 w-full" /></div>
          <div className="card"><div className="skeleton h-75 w-full" /></div>
        </div>
      </div>
    );
  }
  
  if (type === 'transactions') {
    return (
      <div className="space-y-4">
        <div className="skeleton h-10 w-40" />
        <div className="card">
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="skeleton h-12 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="card">
          <div className="skeleton h-4 w-32 mb-3" />
          <div className="skeleton h-8 w-40 mb-2" />
          <div className="skeleton h-3 w-48" />
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;