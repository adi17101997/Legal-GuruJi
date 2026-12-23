import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Send, Scale } from 'lucide-react';
import axiosInstance from '../../services/axiosInstance';
import BrandName from './BrandName';

export default function AskLegalAIDrawer({ sectionId = null, sectionLabel = null }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!query.trim() || loading) return;
    setLoading(true);
    setError('');
    try {
      const res = await axiosInstance.post('/ai/ask', { query: query.trim(), sectionId });
      setResult(res?.data || null);
    } catch (err) {
      setError(err?.message || 'Failed to get AI response.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-amber-500/30 bg-slate-900 p-4 sm:p-5 space-y-4 shadow-xl">
      <div className="flex items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2 text-amber-400 min-w-0">
          <Sparkles className="w-4 h-4 shrink-0" />
          <h3 className="text-sm font-bold text-white leading-snug">
            {sectionLabel ? `Ask AI about ${sectionLabel}` : <>Ask <BrandName /> AI (Grounded in Bare Acts)</>}
          </h3>
        </div>
        <span className="shrink-0 whitespace-nowrap text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20">
          Hybrid RAG
        </span>
      </div>

      <form onSubmit={handleAsk} className="flex flex-col sm:flex-row gap-2 w-full">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={sectionId ? 'Ask a follow-up about this section...' : 'Ask any Indian law question (e.g. BNS 103, NI 138)...'}
          className="w-full min-w-0 flex-1 rounded-xl bg-slate-950 border border-slate-800 px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="w-full sm:w-auto justify-center rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 flex items-center gap-1.5 transition shrink-0 whitespace-nowrap cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          {loading ? 'Analyzing...' : 'Ask AI'}
        </button>
      </form>

      {error && <p className="text-xs text-rose-400">{error}</p>}

      {result && (
        <div className="space-y-3 text-slate-200 pt-1">
          <div className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed bg-slate-950/70 p-4 rounded-xl border border-slate-800">
            {result.answer}
          </div>
          {result.citations?.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                <Scale className="w-3.5 h-3.5 text-amber-400" /> Citations:
              </span>
              {result.citations.map((c) => (
                <Link
                  key={c.sectionId}
                  to={`/sections/${c.sectionId}`}
                  className="rounded-lg bg-slate-800 hover:bg-slate-700 px-2.5 py-1 text-xs text-amber-400 hover:underline transition"
                >
                  {c.lawTitle} — Sec. {c.sectionNumber}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
