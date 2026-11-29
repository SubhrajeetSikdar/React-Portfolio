import React from 'react';

export const Badge = ({ children, className, variant = 'default' }) => {
  const baseStyles = 'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium';
  const variantStyles = {
    default: 'bg-gray-200 text-gray-800',
    secondary: 'bg-blue-200 text-blue-800',
    success: 'bg-green-200 text-green-800',
    danger: 'bg-red-200 text-red-800',
    warning: 'bg-yellow-200 text-yellow-800',
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};