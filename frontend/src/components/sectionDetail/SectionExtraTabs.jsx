import React from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, MapPin, Gavel } from 'lucide-react';
import Badge from '../common/Badge';

export const SectionCompareTab = ({ section, crossRefs }) => (
  <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
    <h3 className="text-xl font-bold font-serif text-white flex items-center gap-2">
      <GitCompare className="w-5 h-5 text-amber-400" /> Statutory Cross-Walk &amp; Side-by-Side Comparison
    </h3>
    {crossRefs.length === 0 ? (
      <p className="text-sm text-slate-400">No cross-walked legacy or successor provisions recorded for this section yet.</p>
    ) : (
      <div className="space-y-6">
        {crossRefs.map((ref) => (
          <div key={ref.id} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="warning">{ref.relation}</Badge>
              {ref.notes && <span className="text-xs text-slate-400">{ref.notes}</span>}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="text-xs font-mono text-amber-400">{section.law?.short_name} — Sec {section.section_number}</div>
                <div className="font-bold text-white">{section.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{section.statutory_text}</p>
              </div>
              <Link to={`/sections/${ref.section.id}`} className="p-4 rounded-xl bg-slate-900 border border-amber-500/30 hover:border-amber-400 transition space-y-2 block">
                <div className="text-xs font-mono text-emerald-400">{ref.section.law?.short_name} — Sec {ref.section.section_number}</div>
                <div className="font-bold text-white">{ref.section.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{ref.section.statutory_text}</p>
              </Link>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

export const SectionStatesTab = ({ stateKeys, selectedState, setSelectedState, amendments }) => (
  <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
    <h3 className="text-xl font-bold font-serif text-white flex items-center gap-2">
      <MapPin className="w-5 h-5 text-amber-400" /> State-Specific Amendments &amp; Local Rules
    </h3>
    {stateKeys.length === 0 ? (
      <p className="text-sm text-slate-400">This provision applies uniformly across India without recorded state-level variations.</p>
    ) : (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {stateKeys.map((code) => (
            <button
              key={code}
              onClick={() => setSelectedState(code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition ${
                selectedState === code ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-300 border border-slate-800'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
        {selectedState && (
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-slate-200 leading-relaxed">
            {amendments[selectedState]}
          </div>
        )}
      </div>
    )}
  </div>
);

export const SectionJudgmentsTab = ({ judgments }) => (
  <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
    <h3 className="text-xl font-bold font-serif text-white flex items-center gap-2">
      <Gavel className="w-5 h-5 text-amber-400" /> Interpreting Supreme Court &amp; High Court Precedents
    </h3>
    {judgments.length === 0 ? (
      <p className="text-sm text-slate-400">No landmark judgments linked to this section yet.</p>
    ) : (
      <div className="space-y-4">
        {judgments.map((j) => (
          <div key={j.id} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-bold text-white font-serif">{j.case_title}</h4>
              <Badge variant="info">{j.scc_air_citation || j.neutral_citation || 'Precedent'}</Badge>
            </div>
            <div className="text-xs font-mono text-amber-400">
              {j.court?.name || 'Supreme Court of India'} • {j.bench_strength || 'Bench'} • {j.judgment_date}
            </div>
            <p className="text-sm text-slate-300 leading-relaxed pt-1">{j.ratio_decidendi}</p>
            <p className="text-xs text-emerald-300 bg-emerald-950/30 p-3 rounded-xl border border-emerald-500/20">
              <strong>Citizen Takeaway:</strong> {j.layman_takeaway}
            </p>
          </div>
        ))}
      </div>
    )}
  </div>
);
