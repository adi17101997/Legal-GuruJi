import React from 'react';

const DEMO_ACCOUNTS = [
  { role: 'CLIENT', label: 'Demo Client', email: 'client@legalguruji.in', password: 'Client@123' },
  { role: 'ADVOCATE', label: 'Demo Advocate', email: 'advocate.vikram@legalguruji.in', password: 'Advocate@123' },
  { role: 'ADMIN', label: 'Demo Admin', email: 'admin@legalguruji.in', password: 'Admin@123' },
  { role: 'OWNER', label: 'Demo Owner', email: 'owner@legalguruji.in', password: 'Owner@123' },
];

const DemoLoginButtons = ({ setValues }) => (
  <div className="pt-4 border-t border-slate-800">
    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold text-center mb-2">
      Quick Demo Logins:
    </p>
    <div className="grid grid-cols-2 gap-1.5 text-xs">
      {DEMO_ACCOUNTS.map((acc) => (
        <button
          key={acc.role}
          type="button"
          onClick={() => setValues({ email: acc.email, password: acc.password })}
          className="py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium text-[11px]"
        >
          {acc.label}
        </button>
      ))}
    </div>
  </div>
);

export default DemoLoginButtons;
