import React from 'react';
import { Lightbulb, Scale, FileCheck, BookOpen, AlertTriangle } from 'lucide-react';

const SectionReaderTab = ({ section, language, displayText }) => {
  const provisos = Array.isArray(section.provisos) ? section.provisos : [];
  const explanations = Array.isArray(section.explanations) ? section.explanations : [];
  const illustrations = Array.isArray(section.illustrations) ? section.illustrations : [];

  return (
    <div className="space-y-8">
      <div className="p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 shadow-2xl space-y-4">
        <div className="flex items-center gap-2 text-amber-400">
          <Lightbulb className="w-6 h-6" />
          <h2 className="text-lg font-bold uppercase tracking-wider font-mono text-amber-300">Plain-Language Citizen Guide</h2>
        </div>
        <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{section.layman_explanation}</p>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-slate-300">
            <Scale className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold font-serif text-white">
              Official Statutory Bare Act Text ({language === 'HI' ? 'हिन्दी' : 'English'})
            </h3>
          </div>
          {language === 'HI' && !section.hindi_statutory_text && (
            <span className="text-[11px] text-amber-400 font-mono">Hindi translation pending — showing English text</span>
          )}
        </div>
        <div className="p-6 rounded-2xl bg-slate-950 font-serif text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line text-justify border border-slate-850">
          {displayText}
        </div>

        {provisos.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400">Provisos &amp; Exceptions</h4>
            <ul className="space-y-2">
              {provisos.map((p, idx) => (
                <li key={idx} className="text-sm text-slate-300 bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-justify">{p}</li>
              ))}
            </ul>
          </div>
        )}

        {explanations.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400">Statutory Explanations</h4>
            <ul className="space-y-2">
              {explanations.map((ex, idx) => (
                <li key={idx} className="text-sm text-slate-300 bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-justify">{ex}</li>
              ))}
            </ul>
          </div>
        )}

        {illustrations.length > 0 && (
          <div className="space-y-2 pt-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400">Illustrations</h4>
            <ul className="space-y-2">
              {illustrations.map((il, idx) => (
                <li key={idx} className="text-sm text-slate-300 italic bg-emerald-950/20 p-3 rounded-xl border border-emerald-500/20 text-justify">{il}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {section.practical_examples && (
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 border-b border-slate-800 pb-3">
            <FileCheck className="w-5 h-5" />
            <h3 className="text-lg font-bold font-serif text-white">Practical Real-World Example</h3>
          </div>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic bg-emerald-950/20 p-5 rounded-2xl border border-emerald-500/20">
            &ldquo;{section.practical_examples}&rdquo;
          </p>
        </div>
      )}

      {section.key_points?.length > 0 && (
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-amber-400 border-b border-slate-800 pb-3">
            <BookOpen className="w-5 h-5" />
            <h3 className="text-lg font-bold font-serif text-white">Key Takeaways &amp; Ingredients</h3>
          </div>
          <ul className="space-y-2.5">
            {section.key_points.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {section.punishment_or_remedy && (
        <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold uppercase tracking-wider text-rose-300">Prescribed Statutory Punishment / Civil Remedy</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{section.punishment_or_remedy}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SectionReaderTab;
