import React from 'react';
import { ListOrdered, ChevronDown } from 'lucide-react';

const LawArrangementAccordion = ({
  law,
  totalSections,
  showArrangement,
  setShowArrangement,
  onSelectSection,
  sectionSearch = '',
  filterSections = (s) => s || [],
}) => (
  <div className="rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl overflow-hidden print:hidden">
    <button
      onClick={() => setShowArrangement(!showArrangement)}
      className="w-full p-5 sm:p-6 bg-slate-900 hover:bg-slate-850 border-b border-slate-800/80 flex items-center justify-between transition-colors"
    >
      <div className="flex items-center gap-3 text-left">
        <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <ListOrdered className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-sm sm:text-base font-bold text-white font-serif tracking-wide uppercase">
            ARRANGEMENT OF SECTIONS
          </h2>
          <p className="text-xs text-slate-400">
            {law.chapters?.length || 0} Chapters &bull; {totalSections} Statutory Sections (Click any section to preview popup)
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-amber-400 hidden sm:inline">
          {showArrangement ? 'Hide Index' : 'Show Index'}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${showArrangement ? 'rotate-180' : ''}`} />
      </div>
    </button>

    {showArrangement && (
      <div className="p-5 sm:p-8 space-y-6 bg-slate-950/40">
        {law.chapters?.length > 0 ? (
          law.chapters.map((chap) => {
            const matched = filterSections(chap.sections, chap);
            if (matched.length === 0 && sectionSearch.trim()) return null;
            return (
            <div key={chap.id} className="space-y-2 border-b border-slate-850/60 pb-4 last:border-none">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase">{chap.chapter_number}</span>
                <span className="text-xs font-serif font-bold text-slate-200 uppercase">{chap.title}</span>
              </div>
              {matched.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-1 pl-3">
                  {matched.map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => onSelectSection(sec)}
                      className="text-xs text-slate-400 hover:text-amber-400 text-left flex items-start gap-1.5 transition-colors py-1 px-2 rounded-lg hover:bg-slate-900/80 group"
                    >
                      <span className="font-mono font-bold text-amber-500/90 group-hover:text-amber-400 shrink-0">{sec.section_number}.</span>
                      <span className="truncate group-hover:underline">{sec.title}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-slate-500 italic pl-3">{chap.description || 'Statutory provisions / Repealed'}</p>
              )}
            </div>
            );
          })
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {law.sections?.map((sec) => (
              <button
                key={sec.id}
                onClick={() => onSelectSection(sec)}
                className="text-xs text-slate-400 hover:text-amber-400 text-left flex items-start gap-1.5 transition-colors py-1 px-2 rounded-lg hover:bg-slate-900/80 group"
              >
                <span className="font-mono font-bold text-amber-400">{sec.section_number}.</span>
                <span className="truncate group-hover:underline">{sec.title}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    )}
  </div>
);

export default LawArrangementAccordion;
