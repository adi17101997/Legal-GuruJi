import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, BookOpen, FileText, ChevronRight } from 'lucide-react';
import Badge from '../common/Badge';

const SearchResultsSections = ({ activeTab, results }) => (
  <div className="space-y-10">
    {(activeTab === 'ALL' || activeTab === 'SECTIONS') && results.sections?.length > 0 && (
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 font-serif border-b border-slate-900 pb-2">
          <Scale className="w-5 h-5 text-amber-400" />
          Statutory Sections ({results.sections.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.sections.map((sec) => (
            <Link
              key={sec.id}
              to={`/laws/${sec.law?.id || 1}/sections/${sec.id}`}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-400">{sec.section_number}</span>
                  <span className="text-[11px] font-mono text-slate-400">{sec.law?.short_name || sec.law?.title}</span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">{sec.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{sec.layman_explanation || sec.statutory_text}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-end text-xs text-amber-400 font-semibold">
                Read Explanation <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    )}

    {(activeTab === 'ALL' || activeTab === 'LAWS') && results.laws?.length > 0 && (
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 font-serif border-b border-slate-900 pb-2">
          <BookOpen className="w-5 h-5 text-amber-400" />
          Acts &amp; Statutes ({results.laws.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.laws.map((law) => (
            <Link
              key={law.id}
              to={`/laws/${law.id}`}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="warning">{law.category?.name || 'Act'}</Badge>
                  <span className="text-xs font-mono text-slate-400">{law.year}</span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">{law.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{law.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-end text-xs text-amber-400 font-semibold">
                Explore Act <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    )}

    {(activeTab === 'ALL' || activeTab === 'ARTICLES') && results.articles?.length > 0 && (
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2 font-serif border-b border-slate-900 pb-2">
          <FileText className="w-5 h-5 text-amber-400" />
          Legal Articles ({results.articles.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.articles.map((art) => (
            <Link
              key={art.id}
              to={`/articles/${art.slug}`}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col justify-between group shadow-lg"
            >
              <div className="space-y-2">
                <Badge variant="default">{art.category?.name || 'Guide'}</Badge>
                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">{art.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{art.excerpt}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-end text-xs text-amber-400 font-semibold">
                Read Guide <ChevronRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    )}
  </div>
);

export default SearchResultsSections;
