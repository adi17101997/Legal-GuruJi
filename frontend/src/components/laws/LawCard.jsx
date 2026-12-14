import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const LawCard = ({ law }) => (
  <Link
    to={`/laws/${law.id}`}
    className="p-7 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-xl backdrop-blur-md"
  >
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 truncate max-w-[78%]">
          {law.short_name || `Act of ${law.year}`}
        </span>
        <span className="text-xs font-mono text-slate-400 font-bold shrink-0">{law.year}</span>
      </div>

      <div>
        <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors font-serif leading-snug">
          {law.title}
        </h3>
        <p className="text-xs font-mono text-amber-400/90 mt-1">
          {law.act_number || 'Central Statute'} &bull; {law.category?.name || 'Statutory Code'}
        </p>
      </div>

      <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
        {law.description}
      </p>
    </div>

    <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-400">
      <span
        className={`flex items-center gap-1.5 font-mono whitespace-nowrap shrink-0 ${
          law.status === 'REPEALED' ? 'text-rose-400' : 'text-emerald-400'
        }`}
      >
        <span
          className={`w-2 h-2 rounded-full ${
            law.status === 'REPEALED' ? 'bg-rose-400' : 'bg-emerald-400 animate-pulse'
          }`}
        />
        {law.status === 'REPEALED' ? 'Repealed' : law.status === 'AMENDED' ? 'Amended' : 'In Force'}
      </span>
      <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center font-bold whitespace-nowrap shrink-0">
        Read Bare Act <ChevronRight className="w-4 h-4 ml-1" />
      </span>
    </div>
  </Link>
);

export default LawCard;
