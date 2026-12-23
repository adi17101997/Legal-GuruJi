import React from 'react';

const BrandName = ({ className = '' }) => (
  <span className={`font-serif font-extrabold text-slate-900 dark:text-white ${className}`}>
    Legal<span className="text-amber-500 dark:text-amber-400">Guruji</span>
  </span>
);

export default BrandName;
