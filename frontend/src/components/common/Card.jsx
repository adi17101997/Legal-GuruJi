import React from 'react';

const Card = ({
  children,
  className = '',
  hoverEffect = true,
  padding = 'p-6',
  onClick,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm ${
        hoverEffect ? 'hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700' : ''
      } transition-all duration-200 ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
