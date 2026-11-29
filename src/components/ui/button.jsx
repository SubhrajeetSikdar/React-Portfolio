import React from 'react';

const Button = ({ children, variant = 'primary', ...props }) => {
  const baseStyles = 'px-4 py-2 rounded focus:outline-none transition-colors';
  const variantStyles = {
    primary: 'bg-cyan-500 text-white hover:bg-cyan-600',
    secondary: 'bg-gray-700 text-white hover:bg-gray-600',
    outline: 'border border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white',
  };

  return (
    <button className={`${baseStyles} ${variantStyles[variant]}`} {...props}>
      {children}
    </button>
  );
};

export default Button;