import React from 'react';
import { Copy, Check, ChevronRight } from 'lucide-react';
import Badge from '../common/Badge';

const DecodedSectionCard = ({ sec, copiedId, onCopy, onOpenModal }) => (
  <div
    onClick={() => onOpenModal(sec)}
    className="p-5 rounded-2xl bg-slate-950 border border-slate-800/90 hover:border-amber-500/50 transition-all flex flex-col justify-between space-y-3 group cursor-pointer"
  >
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
          {sec.section_number}
        </span>
        {sec.is_bailable !== null && (
          <Badge variant={sec.is_bailable ? 'success' : 'danger'}>
            {sec.is_bailable ? 'Bailable' : 'Non-Bailable'}
          </Badge>
        )}
      </div>
      <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-serif">{sec.title}</h3>
      <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">{sec.layman_explanation || sec.statutory_text}</p>
      {sec.practical_examples && (
        <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 italic text-justify">
          <strong>Example:</strong> {sec.practical_examples}
        </div>
      )}
    </div>

    <div className="pt-3 border-t border-slate-850 flex items-center justify-between">
      <button onClick={(e) => onCopy(sec, e)} className="text-[11px] font-semibold text-slate-400 hover:text-amber-400 flex items-center gap-1">
        {copiedId === sec.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
        <span>{copiedId === sec.id ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 group-hover:translate-x-1 transition-all">
        <span>Open Full Popup Details</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </span>
    </div>
  </div>
);

const LawDecodedView = ({ law, sectionSearch, filterSections, copiedId, onCopy, onOpenModal }) => (
  <div className="space-y-8">
    {law.chapters?.length > 0
      ? law.chapters.map((chap) => {
          const matched = filterSections(chap.sections, chap);
          if (matched.length === 0 && sectionSearch.trim()) return null;
          return (
            <div key={chap.id} className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">{chap.chapter_number}</span>
                <h2 className="text-xl font-bold text-white font-serif mt-0.5">{chap.title}</h2>
                {chap.description && <p className="text-xs text-slate-400 mt-1">{chap.description}</p>}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {matched.map((sec) => (
                  <DecodedSectionCard key={sec.id} sec={sec} copiedId={copiedId} onCopy={onCopy} onOpenModal={onOpenModal} />
                ))}
              </div>
            </div>
          );
        })
      : law.sections?.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filterSections(law.sections).map((sec) => (
              <DecodedSectionCard key={sec.id} sec={sec} copiedId={copiedId} onCopy={onCopy} onOpenModal={onOpenModal} />
            ))}
          </div>
        )}
  </div>
);

export default LawDecodedView;
