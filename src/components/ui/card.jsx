import React from 'react';

export const Card = ({ className, children }) => {
  return (
    <div className={`rounded-lg shadow-lg p-4 ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ children }) => {
  return (
    <div className="border-b border-white/10 pb-2 mb-2">
      {children}
    </div>
  );
};

export const CardTitle = ({ className, children }) => {
  return (
    <h3 className={`text-lg font-semibold ${className}`}>
      {children}
    </h3>
  );
};

export const CardContent = ({ className, children }) => {
  return (
    <div className={`text-sm ${className}`}>
      {children}
    </div>
  );
};