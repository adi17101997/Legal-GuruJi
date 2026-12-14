import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Copy, Check, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import Badge from './Badge';
import SectionModalBody from './SectionModalBody';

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
  const [activeTab, setActiveTab] = useState('all');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && hasPrev && onPrev) onPrev();
      else if (e.key === 'ArrowRight' && hasNext && onNext) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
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

  const tabs = [
    { id: 'all', label: '📋 Complete View', show: true },
    { id: 'statutory', label: '📜 Official Bare Act Text', show: true },
    { id: 'layman', label: '💡 Layman Meaning', show: true },
    { id: 'examples', label: '⚖️ Practical Scenarios', show: Boolean(section.practical_examples) },
    { id: 'points', label: '🎯 Key Doctrines & Points', show: section.key_points?.length > 0 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-750 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] z-10 animate-in zoom-in-95 duration-200">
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

        <div className="px-5 sm:px-6 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto custom-scrollbar shrink-0">
          {tabs.filter((t) => t.show).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white bg-slate-900/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <SectionModalBody activeTab={activeTab} section={section} law={law} />

        <div className="p-4 sm:p-5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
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
