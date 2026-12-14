import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, CheckCircle, ShieldCheck, Scale, BookOpen, Users, GraduationCap, HelpCircle, Building } from 'lucide-react';

const StatsOverview = ({ lawsCount, advocatesCount, categoriesCount }) => {
  const cards = [
    {
      label: 'Statutory Bare Acts',
      value: `${lawsCount || 20}+`,
      sub: 'Central Statutes & Supreme Lex',
      foot: 'Browse Acts',
      to: '/laws',
      linkText: 'Explore →',
      icon: Scale,
      bg: 'from-blue-600 to-cyan-700',
      labelColor: 'text-blue-100',
    },
    {
      label: 'Decoded Sections',
      value: '100%',
      sub: 'Plain-Language Layman Explanations',
      foot: 'With Practical Scenarios & Penalties',
      to: '/laws',
      linkText: 'Read →',
      icon: BookOpen,
      bg: 'from-purple-600 via-fuchsia-600 to-pink-600',
      labelColor: 'text-purple-100',
    },
    {
      label: "Team's Lawyers List",
      value: advocatesCount || 4,
      sub: 'Verified Bar Council Advocates',
      foot: 'Across High Courts & Tribunals',
      to: '/advocates',
      linkText: 'View Directory →',
      icon: Users,
      bg: 'from-amber-500 via-orange-600 to-amber-700',
      labelColor: 'text-amber-100',
    },
    {
      label: 'Law Learning Domains',
      value: categoriesCount || 26,
      sub: 'Civil, Criminal, Environment & Constitutional',
      foot: 'Curriculum for Law Students',
      to: '/search',
      linkText: 'Browse All →',
      icon: GraduationCap,
      bg: 'from-emerald-600 to-teal-800',
      labelColor: 'text-emerald-100',
    },
    {
      label: 'Citizen Legal Help',
      value: '24/7',
      sub: 'Structured Intake & Consultation Wizard',
      foot: 'Direct Case Assistance',
      to: '/legal-help',
      linkText: 'Start Intake →',
      icon: HelpCircle,
      bg: 'from-rose-600 via-red-600 to-orange-700',
      labelColor: 'text-rose-100',
    },
  ];

  return (
    <section className="py-10 bg-slate-900/30 border-b border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-850 pb-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 font-serif">
              <BarChart3 className="w-5 h-5 text-amber-400" /> Statutory &amp; Platform Overview
            </h2>
            <p className="text-xs text-slate-400">Real-time statutory database metrics and legal resolution metrics</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" /> Statute Access: 100% Free
            </span>
            <span className="px-2.5 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Bar Council Verified
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {cards.map(({ label, value, sub, foot, to, linkText, icon: Icon, bg, labelColor }) => (
            <div key={label} className={`p-6 rounded-2xl bg-gradient-to-br ${bg} text-white shadow-xl flex flex-col justify-between relative overflow-hidden`}>
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold uppercase tracking-wider ${labelColor} font-mono`}>{label}</span>
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center"><Icon className="w-5 h-5 text-white" /></div>
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-black">{value}</h3>
                <p className={`text-xs ${labelColor} mt-1`}>{sub}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-white/90 font-medium">
                <span>{foot}</span>
                <Link to={to} className="underline hover:text-white font-bold">{linkText}</Link>
              </div>
            </div>
          ))}

          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-navy-950 text-white shadow-xl border border-slate-700 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">Governance &amp; Patron</span>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center"><Building className="w-5 h-5 text-amber-400" /></div>
            </div>
            <div className="mt-4">
              <h3 className="text-xl font-bold font-serif text-white truncate">Vijya Kashyap</h3>
              <p className="text-xs text-amber-300 font-medium mt-0.5">Ex Law Officer, MoEFCC, Govt. of India</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300 font-medium">
              <span>&amp; Founder Aditya Akash Kashyap</span>
              <Link to="/founder" className="text-amber-400 underline font-bold">Profile →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsOverview;
