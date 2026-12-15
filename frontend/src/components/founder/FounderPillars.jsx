import React from 'react';
import { Scale, ShieldCheck, Heart } from 'lucide-react';

const FounderPillars = ({ founder }) => {
  const pillars = [
    {
      title: 'The Vision',
      icon: Scale,
      bg: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
      footColor: 'text-amber-400',
      foot: 'Rule of Law for All',
      body: founder?.vision || 'To empower every citizen with clear, accessible, and structured legal knowledge so that the rule of law serves as an accessible shield for all.',
    },
    {
      title: 'The Mission',
      icon: ShieldCheck,
      bg: 'bg-sky-500/10 border-sky-500/20 text-sky-400',
      footColor: 'text-sky-400',
      foot: 'Open Access & Verified Advocacy',
      body: founder?.mission || '1. Provide free open-access statutory laws and plain-language layman explanations.\n2. Enable citizens to discover and contact verified advocates directly.\n3. Uphold strict Bar Council of India standards.',
    },
    {
      title: 'The Philosophy',
      icon: Heart,
      bg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
      footColor: 'text-emerald-400',
      foot: 'Justice as a Public Good',
      body: founder?.philosophy || 'Knowledge of the law is a fundamental public good. When people understand their statutory rights and procedures, justice becomes tangible and accessible.',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
      {pillars.map(({ title, icon: Icon, bg, footColor, foot, body }) => (
        <div key={title} className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 flex flex-col justify-between shadow-lg">
          <div className="space-y-3">
            <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-inner ${bg}`}>
              <Icon className="w-6 h-6" />
            </div>
            <h4 className="text-lg sm:text-xl font-bold text-white font-serif">{title}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line text-left">{body}</p>
          </div>
          <div className={`pt-3 border-t border-slate-800 text-[11px] font-mono font-semibold ${footColor}`}>{foot}</div>
        </div>
      ))}
    </div>
  );
};

export default FounderPillars;
