import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, GraduationCap, ChevronRight } from 'lucide-react';

const ArticleCard = ({ art }) => (
  <Link
    to={`/articles/${art.slug}`}
    className="p-7 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-xl backdrop-blur-md"
  >
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30 truncate max-w-[70%]">
          {art.category?.name || 'Law Curriculum'}
        </span>
        <span className="text-xs font-mono text-slate-400 flex items-center gap-1 font-semibold whitespace-nowrap shrink-0">
          <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          {art.read_time_minutes || 7} min study
        </span>
      </div>

      <div>
        <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors font-serif leading-snug">
          {art.title}
        </h3>
        {art.law && (
          <p className="text-xs font-mono text-amber-400/90 mt-1">
            Ref: {art.law.title}
          </p>
        )}
      </div>

      <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
        {art.excerpt}
      </p>
    </div>

    <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
      <span className="flex items-center gap-1.5 font-mono text-sky-400">
        <GraduationCap className="w-4 h-4 text-sky-400" />
        Academic Module
      </span>
      <span className="text-amber-400 group-hover:translate-x-1 transition-transform flex items-center font-bold">
        Read Full Syllabus <ChevronRight className="w-4 h-4 ml-1" />
      </span>
    </div>
  </Link>
);

export default ArticleCard;
