import React from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, Maximize2, ExternalLink, Info } from 'lucide-react';

const SectionRow = ({ sec, lawId, copiedId, expanded, onCopy, onOpenModal, onToggleExplanation }) => (
  <div id={`section-${sec.id}`} className="pt-6 first:pt-0 space-y-4 scroll-mt-24 group">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h4
        onClick={() => onOpenModal(sec)}
        className="text-base sm:text-lg font-bold text-white font-serif leading-snug hover:text-amber-400 cursor-pointer transition-colors print:text-black flex items-center gap-2"
      >
        <span className="font-mono text-amber-400 mr-1 print:text-black">{sec.section_number}.</span>
        <span>{sec.title}</span>
      </h4>

      <div className="flex items-center gap-2 print:hidden opacity-80 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => onCopy(sec, e)}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-amber-400 transition-colors text-xs flex items-center gap-1"
          title="Copy Statutory Text"
        >
          {copiedId === sec.id ? (
            <><Check className="w-3.5 h-3.5 text-emerald-400" /><span className="text-[10px] text-emerald-400">Copied</span></>
          ) : (
            <><Copy className="w-3.5 h-3.5" /><span className="text-[10px]">Copy</span></>
          )}
        </button>
        <button
          onClick={() => onOpenModal(sec)}
          className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-colors text-xs flex items-center gap-1"
          title="Open Detailed Article Popup"
        >
          <Maximize2 className="w-3.5 h-3.5" /><span className="text-[10px] font-bold">Popup</span>
        </button>
        <Link
          to={`/laws/${lawId}/sections/${sec.id}`}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-amber-400 transition-colors text-xs flex items-center gap-1"
          title="Open Dedicated Section Analysis Page"
        >
          <ExternalLink className="w-3.5 h-3.5" /><span className="text-[10px]">Deep Dive</span>
        </Link>
      </div>
    </div>

    <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800/80 text-sm sm:text-base text-slate-200 font-serif leading-relaxed whitespace-pre-line text-justify print:bg-white print:border-none print:text-black print:p-0">
      {sec.statutory_text}
    </div>

    <div className="print:hidden space-y-2">
      <button
        onClick={(e) => onToggleExplanation(sec.id, e)}
        className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
      >
        <Info className="w-3.5 h-3.5" />
        <span>{expanded ? 'Hide Plain-Language Explanation' : '💡 Show Plain-Language Explanation & Judicial Doctrines'}</span>
      </button>

      {expanded && (
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/20 space-y-3">
          <div>
            <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">Layman Meaning:</h5>
            <p className="text-xs text-slate-300 leading-relaxed">{sec.layman_explanation}</p>
          </div>
          {sec.practical_examples && (
            <div>
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Practical Example:</h5>
              <p className="text-xs text-slate-400 italic leading-relaxed">{sec.practical_examples}</p>
            </div>
          )}
          {sec.key_points?.length > 0 && (
            <div>
              <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">Key Legal Points:</h5>
              <ul className="list-disc list-inside text-xs text-slate-400 space-y-0.5">
                {sec.key_points.map((pt, idx) => <li key={idx}>{pt}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  </div>
);

const LawBareActView = ({
  law,
  sectionSearch,
  filterSections,
  copiedId,
  expandedExplanations,
  onCopy,
  onOpenModal,
  onToggleExplanation,
}) => (
  <div className="space-y-10">
    {law.chapters?.length > 0
      ? law.chapters.map((chap) => {
          const matched = filterSections(chap.sections, chap);
          if (matched.length === 0 && sectionSearch.trim()) return null;
          return (
            <div key={chap.id} className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6 print:bg-white print:border-none print:shadow-none print:p-0 print:space-y-4">
              <div className="text-center border-b border-slate-800 pb-5 space-y-1 print:border-b-2 print:border-black">
                <h2 className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase print:text-black">{chap.chapter_number}</h2>
                <h3 className="text-lg sm:text-xl font-extrabold text-white font-serif uppercase tracking-wide print:text-black">{chap.title}</h3>
                {chap.description && <p className="text-xs text-slate-400 font-serif italic max-w-2xl mx-auto print:text-gray-600">{chap.description}</p>}
              </div>
              <div className="space-y-8 divide-y divide-slate-850 print:divide-gray-300">
                {matched.map((sec) => (
                  <SectionRow
                    key={sec.id}
                    sec={sec}
                    lawId={law.id}
                    copiedId={copiedId}
                    expanded={!!expandedExplanations[sec.id]}
                    onCopy={onCopy}
                    onOpenModal={onOpenModal}
                    onToggleExplanation={onToggleExplanation}
                  />
                ))}
              </div>
            </div>
          );
        })
      : law.sections?.length > 0 && (
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
            <div className="space-y-8 divide-y divide-slate-850">
              {filterSections(law.sections).map((sec) => (
                <SectionRow
                  key={sec.id}
                  sec={sec}
                  lawId={law.id}
                  copiedId={copiedId}
                  expanded={!!expandedExplanations[sec.id]}
                  onCopy={onCopy}
                  onOpenModal={onOpenModal}
                  onToggleExplanation={onToggleExplanation}
                />
              ))}
            </div>
          </div>
        )}
  </div>
);

export default LawBareActView;
