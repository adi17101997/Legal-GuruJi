import React from 'react';

const Badge = ({
  children,
  variant = 'default', // 'default', 'success', 'warning', 'danger', 'info', 'gold', 'navy'
  size = 'sm', // 'xs', 'sm', 'md'
  className = '',
}) => {
  const sizeStyles = {
    xs: 'px-2 py-0.5 text-[10px]',
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  };

  const variantStyles = {
    default: 'bg-slate-100 text-slate-700 border border-slate-200',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200',
    danger: 'bg-rose-50 text-rose-700 border border-rose-200',
    info: 'bg-sky-50 text-sky-700 border border-sky-200',
    gold: 'bg-gold-50 text-gold-600 border border-gold-300 font-semibold',
    navy: 'bg-navy-800 text-white border border-slate-700 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  };

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap font-medium rounded-full ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
