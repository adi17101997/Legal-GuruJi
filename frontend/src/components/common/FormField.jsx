import React from 'react';

const FormField = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  touched,
  required = false,
  helperText,
  as = 'input', // 'input', 'textarea', 'select'
  options = [], // For select: [{ label, value }]
  rows = 4,
  className = '',
  disabled = false,
  children,
  ...props
}) => {
  const hasError = touched && error;

  const baseInputClasses = `w-full px-3.5 py-2.5 rounded-xl border text-sm font-medium transition-all focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-500/80 focus:ring-red-500/40 bg-red-50 text-red-900 placeholder-red-400 dark:bg-red-950/20 dark:text-white'
      : 'border-slate-300 dark:border-slate-750 focus:border-amber-500 focus:ring-amber-500/30 bg-white text-slate-900 placeholder-slate-400 dark:bg-slate-950/90 dark:text-white dark:placeholder-slate-500 hover:border-slate-400 dark:hover:border-slate-650 shadow-xs'
  } ${disabled ? 'bg-slate-100 text-slate-500 dark:bg-slate-900 dark:text-slate-500 cursor-not-allowed opacity-60' : ''}`;

  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
          {label} {required && <span className="text-amber-500 dark:text-amber-400">*</span>}
        </label>
      )}

      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          rows={rows}
          placeholder={placeholder}
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={baseInputClasses}
          {...props}
        />
      ) : as === 'select' ? (
        <select
          id={name}
          name={name}
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={`${baseInputClasses} cursor-pointer`}
          {...props}
        >
          {children || (
            <>
              <option value="" className="bg-white text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                {placeholder || 'Select an option'}
              </option>
              {options.map((opt, idx) => (
                <option key={idx} value={opt.value} className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
                  {opt.label}
                </option>
              ))}
            </>
          )}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value ?? ''}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          className={baseInputClasses}
          {...props}
        />
      )}

      {hasError ? (
        <p className="mt-1.5 text-xs text-red-500 dark:text-red-400 font-medium flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
};

export default FormField;
