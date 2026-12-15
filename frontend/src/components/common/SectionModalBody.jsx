import React from 'react';
import { FileText, Sparkles, Scale, Landmark, Gavel } from 'lucide-react';

const SectionModalBody = ({ activeTab, section, law }) => (
  <div className="p-5 sm:p-8 space-y-6 overflow-y-auto flex-1 custom-scrollbar text-slate-200">
    {(activeTab === 'all' || activeTab === 'statutory') && (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            Official Statutory Language &amp; Bare Act Provision
          </h3>
        </div>
        <div className="p-5 sm:p-6 rounded-2xl bg-slate-950 border border-slate-800 font-serif text-sm sm:text-base leading-relaxed whitespace-pre-line text-slate-100 shadow-inner text-justify">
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

    {(activeTab === 'all' || activeTab === 'layman') && section.layman_explanation && (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono">
            Plain-Language Layman Explanation
          </h3>
        </div>
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-amber-500/20 text-xs sm:text-sm leading-relaxed text-slate-300 text-justify">
          {section.layman_explanation}
        </div>
      </div>
    )}

    {(activeTab === 'all' || activeTab === 'examples') && section.practical_examples && (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-sky-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 font-mono">
            Practical Scenarios &amp; Real-World Application
          </h3>
        </div>
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300 italic leading-relaxed text-justify">
          {section.practical_examples}
        </div>
      </div>
    )}

    {(activeTab === 'all' || activeTab === 'points') && section.key_points?.length > 0 && (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Landmark className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
            Key Legal Doctrines &amp; Statutory Principles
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
);

export default SectionModalBody;
