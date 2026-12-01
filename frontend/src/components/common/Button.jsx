import React from 'react';

const Button = ({
  children,
  variant = 'primary', // 'primary', 'gold', 'secondary', 'outline', 'danger'
  size = 'md', // 'sm', 'md', 'lg'
  isLoading = false,
  disabled = false,
  type = 'button',
  onClick,
  className = '',
  icon: Icon,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none';

  const sizeStyles = {
    sm: 'px-3.5 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  };

  const variantStyles = {
    primary:
      'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-md shadow-amber-500/20 focus:ring-amber-400 active:scale-[0.98] border border-amber-400/40',
    gold:
      'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/25 focus:ring-amber-400 active:scale-[0.98] border border-amber-300',
    secondary:
      'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 shadow-sm focus:ring-amber-500 active:scale-[0.98] dark:bg-slate-900 dark:hover:bg-slate-800 dark:text-slate-100 dark:border-slate-750',
    outline:
      'border-2 border-amber-500/80 text-amber-600 hover:bg-amber-500 hover:text-slate-950 focus:ring-amber-500 active:scale-[0.98] dark:border-amber-400 dark:text-amber-400 dark:hover:bg-amber-400 dark:hover:text-slate-950',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-sm focus:ring-rose-500 active:scale-[0.98]',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : Icon ? (
        <Icon className={`h-4 w-4 ${children ? 'mr-2' : ''}`} />
      ) : null}
      {children}
    </button>
  );
};

export default Button;
