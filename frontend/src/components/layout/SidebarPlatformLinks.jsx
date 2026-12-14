import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Scale, BookMarked, Users, HelpCircle, Sparkles } from 'lucide-react';

const PLATFORM_LINKS = [
  { to: '/categories', label: '26 Legal Practice Areas', icon: GraduationCap, color: 'text-amber-400' },
  { to: '/laws', label: 'Master Bare Acts Library', icon: Scale, color: 'text-amber-400' },
  { to: '/articles', label: 'Law Articles & Decoded Guides', icon: BookMarked, color: 'text-amber-400' },
  { to: '/advocates', label: "Team's Lawyers List", icon: Users, color: 'text-amber-400' },
  { to: '/legal-help', label: 'Get Legal Help Wizard', icon: HelpCircle, color: 'text-emerald-400' },
  { to: '/founder', label: 'Owner & Founder', icon: Sparkles, color: 'text-amber-400' },
];

export const SidebarPlatformLinks = ({ pathname }) => (
  <div className="pt-3 border-t border-slate-850 space-y-1.5">
    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/90 font-mono px-2 block">
      Platform &amp; Desk
    </span>
    {PLATFORM_LINKS.map(({ to, label, icon: Icon, color }) => (
      <Link
        key={to}
        to={to}
        className={`flex items-center gap-2 px-2.5 py-2 rounded-xl transition-all ${
          pathname === to
            ? 'text-amber-400 bg-amber-500/10 font-bold border border-amber-500/30'
            : 'text-slate-300 hover:text-white hover:bg-slate-900'
        }`}
      >
        <Icon className={`w-3.5 h-3.5 ${color}`} />
        <span>{label}</span>
      </Link>
    ))}
  </div>
);

export const SidebarPatronCard = () => (
  <div className="p-3 border-t border-slate-850 bg-slate-900/60">
    <Link
      to="/founder"
      className="block p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 transition-all group"
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 font-mono">
          Institutional Patron
        </span>
        <span className="text-[9px] font-mono text-slate-400">Ex MoEFCC</span>
      </div>
      <p className="text-xs font-bold text-white mt-1 group-hover:text-amber-400 transition-colors">
        Vijya Kashyap &bull; Govt. of India
      </p>
    </Link>
  </div>
);
