import React from 'react';
import { Sparkles, Globe, ExternalLink, RefreshCw } from 'lucide-react';

const ArticleAiGuide = ({ aiGuide, aiLoading, onRefresh }) => (
  <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-amber-400" />
        <h3 className="text-lg font-bold text-white font-serif">AI &amp; Live Web Study Notes</h3>
        {aiGuide?.provider && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
            {aiGuide.provider}
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={onRefresh}
        disabled={aiLoading}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${aiLoading ? 'animate-spin' : ''}`} />
        {aiLoading ? 'Searching Web & AI...' : 'Refresh AI & Web Notes'}
      </button>
    </div>

    {aiLoading ? (
      <div className="py-6 flex items-center gap-3 text-xs text-slate-400">
        <div className="w-5 h-5 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
        <span>Fetching live web context &amp; AI commentary for this syllabus module...</span>
      </div>
    ) : aiGuide ? (
      <div className="space-y-4">
        <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line">
          {aiGuide.ai_notes}
        </div>

        {Array.isArray(aiGuide.web_sources) && aiGuide.web_sources.length > 0 && (
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-sky-400" /> Live Web References
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {aiGuide.web_sources.map((src, i) => (
                <a
                  key={i}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 transition flex items-start justify-between gap-2 group"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-amber-300 group-hover:underline truncate">
                      {src.title}
                    </p>
                    {src.snippet && (
                      <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{src.snippet}</p>
                    )}
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    ) : (
      <p className="text-xs text-slate-400">
        Click &ldquo;Refresh AI &amp; Web Notes&rdquo; to load live web and AI commentary.
      </p>
    )}
  </div>
);

export default ArticleAiGuide;
