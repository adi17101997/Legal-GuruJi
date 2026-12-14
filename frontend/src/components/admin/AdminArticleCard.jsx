import React from 'react';
import { Clock, Edit2, Trash2 } from 'lucide-react';

const AdminArticleCard = ({ article, onEdit, onDelete }) => (
  <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-xl overflow-hidden flex flex-col justify-between transition-all hover:border-slate-300 dark:hover:border-slate-700">
    <div>
      <img
        src={article.thumbnail_url || 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?auto=format&fit=crop&q=80&w=600'}
        alt={article.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 truncate max-w-[74%]">
            {article.category?.name || 'Legal Guide'}
          </span>
          <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono whitespace-nowrap shrink-0">
            <Clock className="w-3 h-3 shrink-0" /> {article.read_time_minutes} Mins
          </span>
        </div>

        <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 font-serif">{article.title}</h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">{article.excerpt}</p>
      </div>
    </div>

    <div className="p-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-xs">
      <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Published
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onEdit(article)}
          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-amber-500 cursor-pointer"
          title="Edit Module"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(article)}
          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
          title="Delete Module"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
        <a
          href={`/articles/${article.slug}`}
          target="_blank"
          rel="noreferrer"
          className="font-bold text-amber-600 dark:text-amber-400 hover:underline ml-1"
        >
          View →
        </a>
      </div>
    </div>
  </div>
);

export default AdminArticleCard;
