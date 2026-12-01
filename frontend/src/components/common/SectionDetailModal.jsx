import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Scale,
  BookOpen,
  FileText,
  Copy,
  Check,
  Printer,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  HelpCircle,
  Gavel,
  Landmark,
  Layers,
  BookMarked
} from 'lucide-react';
import Badge from './Badge';
import Button from './Button';

const SectionDetailModal = ({
  isOpen = false,
  onClose = () => {},
  section = null,
  law = null,
  onPrev = null,
  onNext = null,
  hasPrev = false,
  hasNext = false,
}) => {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'statutory' | 'layman' | 'examples' | 'points'
  const [copied, setCopied] = useState(false);

  // Close on Escape key, navigate on Left/Right arrow
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev && onPrev) {
        onPrev();
      } else if (e.key === 'ArrowRight' && hasNext && onNext) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    // Lock body scroll
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!isOpen || !section) return null;

  const handleCopy = () => {
    const textToCopy = `${section.section_number}: ${section.title}\n\n${law?.title || 'Statutory Code'}\n\nSTATUTORY TEXT:\n${section.statutory_text}\n\nLAYMAN EXPLANATION:\n${section.layman_explanation || 'N/A'}\n\n[LegalGuruji - Indian Legal Knowledge Platform]`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Clickable Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-750 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] z-10 animate-in zoom-in-95 duration-200">
        
        {/* ========================================================================= */}
        {/* MODAL TOP HEADER */}
        {/* ========================================================================= */}
        <div className="p-5 sm:p-6 bg-slate-950 border-b border-slate-800 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                {law?.short_name || law?.title || 'Statutory Code'}
              </span>
              <span className="text-slate-600">&bull;</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 font-mono uppercase">
                {section.content_type || 'SECTION'}
              </span>
              {section.is_bailable !== null && (
                <Badge variant={section.is_bailable ? 'success' : 'danger'}>
                  {section.is_bailable ? 'Bailable' : 'Non-Bailable'}
                </Badge>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white font-serif tracking-tight leading-snug">
              <span className="font-mono text-amber-400 mr-2">{section.section_number}:</span>
              {section.title}
            </h2>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleCopy}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-750 transition-all text-xs flex items-center gap-1"
              title="Copy Section Details"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline text-xs">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-750 transition-all"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* NAVIGATION TABS */}
        {/* ========================================================================= */}
        <div className="px-5 sm:px-6 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto custom-scrollbar shrink-0">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            📋 Complete View
          </button>
          <button
            onClick={() => setActiveTab('statutory')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'statutory'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            📜 Official Bare Act Text
          </button>
          <button
            onClick={() => setActiveTab('layman')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeTab === 'layman'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-900/60'
            }`}
          >
            💡 Layman Meaning
          </button>
          {section.practical_examples && (
            <button
              onClick={() => setActiveTab('examples')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'examples'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white bg-slate-900/60'
              }`}
            >
              ⚖️ Practical Scenarios
            </button>
          )}
          {section.key_points && section.key_points.length > 0 && (
            <button
              onClick={() => setActiveTab('points')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'points'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white bg-slate-900/60'
              }`}
            >
              🎯 Key Doctrines & Points
            </button>
          )}
        </div>

        {/* ========================================================================= */}
        {/* SCROLLABLE CONTENT BODY */}
        {/* ========================================================================= */}
        <div className="p-5 sm:p-8 space-y-6 overflow-y-auto flex-1 custom-scrollbar text-slate-200">
          
          {/* SECTION 1: OFFICIAL STATUTORY TEXT */}
          {(activeTab === 'all' || activeTab === 'statutory') && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Official Statutory Language & Bare Act Provision
                </h3>
              </div>
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 font-serif text-sm sm:text-base leading-relaxed whitespace-pre-line text-slate-100 shadow-inner">
                {section.statutory_text ? (
                  section.statutory_text
                ) : (
                  <div className="space-y-2 text-slate-300 font-sans text-xs not-italic">
                    <p className="font-serif text-sm font-bold text-amber-400">
                      {section.section_number}. {section.title}
                    </p>
                    <p className="text-slate-300 leading-relaxed font-serif">
                      {section.layman_explanation || `Official statutory provision as enacted under ${law?.title || 'the Code'}.`}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SECTION 2: PLAIN-LANGUAGE EXPLANATION */}
          {(activeTab === 'all' || activeTab === 'layman') && section.layman_explanation && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
                  Plain-Language Layman Explanation
                </h3>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-amber-500/20 text-xs sm:text-sm leading-relaxed text-slate-300">
                {section.layman_explanation}
              </div>
            </div>
          )}

          {/* SECTION 3: PRACTICAL EXAMPLES & SCENARIOS */}
          {(activeTab === 'all' || activeTab === 'examples') && section.practical_examples && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
                  Practical Scenarios & Real-World Application
                </h3>
              </div>
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                {section.practical_examples}
              </div>
            </div>
          )}

          {/* SECTION 4: KEY LEGAL DOCTRINES & PRECEDENTS */}
          {(activeTab === 'all' || activeTab === 'points') && section.key_points && section.key_points.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Landmark className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Key Legal Doctrines & Statutory Principles
                </h3>
              </div>
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {section.key_points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* SECTION 5: PUNISHMENT OR CONSTITUTIONAL REMEDY */}
          {section.punishment_or_remedy && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
              <Gavel className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  Constitutional Remedy / Statutory Punishment:
                </h4>
                <p className="text-xs text-slate-200 leading-relaxed font-semibold">
                  {section.punishment_or_remedy}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ========================================================================= */}
        {/* MODAL FOOTER & PREV / NEXT NAVIGATION */}
        {/* ========================================================================= */}
        <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          {/* Prev / Next Article Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onPrev}
              disabled={!hasPrev}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-xs font-semibold flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Article</span>
            </button>

            <button
              onClick={onNext}
              disabled={!hasNext}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-750 disabled:opacity-40 disabled:cursor-not-allowed transition-all text-xs font-semibold flex items-center gap-1"
            >
              <span>Next Article</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Deep Dive Full Page Link */}
          {law?.id && section?.id && (
            <Link
              to={`/laws/${law.id}/sections/${section.id}`}
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 font-bold hover:from-amber-400 hover:to-amber-300 transition-all text-xs flex items-center gap-1.5 shadow-md"
            >
              <span>Open Dedicated Analysis Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

      </div>
    </div>
  );
};

export default SectionDetailModal;
