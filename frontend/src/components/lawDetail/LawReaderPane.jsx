import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../common/Badge';
import AskLegalAIDrawer from '../common/AskLegalAIDrawer';

const LawReaderPane = ({
  law,
  tocData,
  sectionSearch,
  setSectionSearch,
  activeReaderSection,
  readerLoading,
  aiExplainLoading,
  onSelectSection,
  onGenerateExplanation,
}) => {
  const tocSections = [
    ...((tocData?.chapters || []).flatMap((ch) => ch.sections || [])),
    ...(tocData?.sections || []),
  ].filter(
    (s) =>
      !sectionSearch.trim() ||
      s.section_number.toLowerCase().includes(sectionSearch.toLowerCase()) ||
      s.title.toLowerCase().includes(sectionSearch.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print:hidden">
      <div className="lg:col-span-3 rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-3 max-h-[75vh] overflow-y-auto">
        <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">Table of Contents</div>
        <input
          type="text"
          value={sectionSearch}
          onChange={(e) => setSectionSearch(e.target.value)}
          placeholder="Filter sections..."
          className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500"
        />
        <div className="space-y-1.5">
          {tocSections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => onSelectSection(sec.id)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs transition ${
                activeReaderSection?.id === sec.id
                  ? 'bg-amber-500 text-slate-950 font-bold'
                  : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <span className="font-mono mr-1.5">{sec.section_number}.</span>
              <span className="line-clamp-1">{sec.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-5">
        {readerLoading ? (
          <p className="text-xs text-slate-400">Loading section...</p>
        ) : !activeReaderSection ? (
          <p className="text-xs text-slate-400">Select a section from the left pane to read its bare text and layman guide.</p>
        ) : (
          <>
            <div className="flex items-start justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <Badge variant="warning">{activeReaderSection.section_number}</Badge>
                <h3 className="text-lg font-bold text-white font-serif mt-2">{activeReaderSection.title}</h3>
              </div>
              <Link to={`/sections/${activeReaderSection.id}`} className="text-xs text-amber-400 hover:underline shrink-0">
                Full Page →
              </Link>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-200 font-serif whitespace-pre-line leading-relaxed">
              {activeReaderSection.statutory_text}
            </div>
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">Plain-Language Guide</span>
                <button
                  type="button"
                  onClick={() => onGenerateExplanation(activeReaderSection.id)}
                  disabled={aiExplainLoading}
                  className="text-[11px] font-bold text-amber-400 hover:underline"
                >
                  {aiExplainLoading ? 'Generating...' : 'Refresh / AI Explain'}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {activeReaderSection.layman_explanation || 'Click "Refresh / AI Explain" to generate a plain-language guide.'}
              </p>
            </div>
          </>
        )}
      </div>

      <div className="lg:col-span-4">
        <AskLegalAIDrawer
          sectionId={activeReaderSection?.id || null}
          sectionLabel={activeReaderSection ? `${law.short_name || 'Act'} Sec. ${activeReaderSection.section_number}` : null}
        />
      </div>
    </div>
  );
};

export default LawReaderPane;
