import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Scale,
  BookOpen,
  Lightbulb,
  FileCheck,
  AlertTriangle,
  ArrowLeft,
  Users,
  GitCompare,
  MapPin,
  Gavel,
  Languages,
} from 'lucide-react';
import { fetchSectionDetailRequest } from '../../store/slices/lawSlice';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import AskLegalAIDrawer from '../../components/common/AskLegalAIDrawer';

const SectionDetailPage = () => {
  const { lawId, sectionId, id } = useParams();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('READER');
  const [language, setLanguage] = useState('EN');
  const [selectedState, setSelectedState] = useState(null);

  const { currentSection, loading } = useSelector((state) => state.laws);

  useEffect(() => {
    const idToFetch = sectionId || id || lawId;
    if (idToFetch) {
      dispatch(fetchSectionDetailRequest(idToFetch));
    }
  }, [dispatch, lawId, sectionId, id]);

  useEffect(() => {
    if (currentSection?.state_amendments) {
      const keys = Object.keys(currentSection.state_amendments);
      setSelectedState(keys.length > 0 ? keys[0] : null);
    }
  }, [currentSection]);

  if (loading || !currentSection) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-20 text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-12 h-12 rounded-full bg-slate-800 mx-auto" />
          <p className="text-sm text-slate-400">Loading statutory section...</p>
        </div>
      </div>
    );
  }

  const stateKeys = Object.keys(currentSection.state_amendments || {});
  const crossRefs = [
    ...(currentSection.outgoingReferences || []).map((r) => ({
      id: `out-${r.id}`,
      relation: r.relation_type,
      notes: r.notes,
      section: r.targetSection,
    })),
    ...(currentSection.incomingReferences || []).map((r) => ({
      id: `in-${r.id}`,
      relation: r.relation_type,
      notes: r.notes,
      section: r.sourceSection,
    })),
  ].filter((r) => r.section);

  const judgments = currentSection.judgments || [];
  const provisos = Array.isArray(currentSection.provisos) ? currentSection.provisos : [];
  const explanations = Array.isArray(currentSection.explanations) ? currentSection.explanations : [];
  const illustrations = Array.isArray(currentSection.illustrations) ? currentSection.illustrations : [];

  const displayTitle =
    language === 'HI' && currentSection.hindi_title ? currentSection.hindi_title : currentSection.title;
  const displayText =
    language === 'HI' && currentSection.hindi_statutory_text
      ? currentSection.hindi_statutory_text
      : currentSection.statutory_text;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={currentSection.law ? `/laws/${currentSection.law.id}` : '/laws'}
            className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-amber-400"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to {currentSection.law?.short_name || 'Act Index'}
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === 'EN' ? 'HI' : 'EN')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-amber-300 hover:border-amber-500/50 transition"
            >
              <Languages className="w-3.5 h-3.5" />
              {language === 'EN' ? 'Switch to हिन्दी' : 'Switch to English'}
            </button>
            <span className="text-xs font-mono text-amber-400 hidden sm:inline">
              {currentSection.law?.title}
            </span>
          </div>
        </div>

        {/* Section Header Banner */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="warning">{currentSection.section_number}</Badge>
            {currentSection.law?.status && (
              <Badge variant={currentSection.law.status === 'REPEALED' ? 'danger' : 'info'}>
                {currentSection.law.status}
              </Badge>
            )}
            {currentSection.is_cognizable !== null && (
              <Badge variant={currentSection.is_cognizable ? 'danger' : 'default'}>
                {currentSection.is_cognizable ? 'Cognizable Offence' : 'Non-Cognizable'}
              </Badge>
            )}
            {currentSection.is_bailable !== null && (
              <Badge variant={currentSection.is_bailable ? 'info' : 'warning'}>
                {currentSection.is_bailable ? 'Bailable' : 'Non-Bailable'}
              </Badge>
            )}
            {currentSection.triable_by_court && (
              <Badge variant="default">{currentSection.triable_by_court}</Badge>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif leading-tight">
            {currentSection.section_number}: {displayTitle}
          </h1>

          <p className="text-xs font-mono text-slate-400">
            Under: {currentSection.law?.title}{' '}
            {currentSection.chapter ? `(${currentSection.chapter.title})` : ''}
          </p>
        </div>

        {/* Bare Act Reader Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {[
            { id: 'READER', label: 'Bare Act & Layman Guide', icon: Scale },
            { id: 'COMPARE', label: `Old ↔ New Comparison (${crossRefs.length})`, icon: GitCompare },
            { id: 'STATES', label: `State Amendments (${stateKeys.length})`, icon: MapPin },
            { id: 'JUDGMENTS', label: `Landmark Judgments (${judgments.length})`, icon: Gavel },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-amber-500/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: BARE ACT & LAYMAN GUIDE */}
        {activeTab === 'READER' && (
          <div className="space-y-8">
            {/* Layman Guide */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 shadow-2xl space-y-4">
              <div className="flex items-center gap-2 text-amber-400">
                <Lightbulb className="w-6 h-6" />
                <h2 className="text-lg font-bold uppercase tracking-wider font-mono text-amber-300">
                  Plain-Language Citizen Guide
                </h2>
              </div>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {currentSection.layman_explanation}
              </p>
            </div>

            {/* Official Bare Act Text */}
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 text-slate-300">
                  <Scale className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg font-bold font-serif text-white">
                    Official Statutory Bare Act Text ({language === 'HI' ? 'हिन्दी' : 'English'})
                  </h3>
                </div>
                {language === 'HI' && !currentSection.hindi_statutory_text && (
                  <span className="text-[11px] text-amber-400 font-mono">
                    Hindi translation pending — showing English text
                  </span>
                )}
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 font-serif text-sm sm:text-base text-slate-300 leading-relaxed whitespace-pre-line border border-slate-850">
                {displayText}
              </div>

              {provisos.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400">Provisos & Exceptions</h4>
                  <ul className="space-y-2">
                    {provisos.map((p, idx) => (
                      <li key={idx} className="text-sm text-slate-300 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {explanations.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-sky-400">Statutory Explanations</h4>
                  <ul className="space-y-2">
                    {explanations.map((ex, idx) => (
                      <li key={idx} className="text-sm text-slate-300 bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {illustrations.length > 0 && (
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400">Illustrations</h4>
                  <ul className="space-y-2">
                    {illustrations.map((il, idx) => (
                      <li key={idx} className="text-sm text-slate-300 italic bg-emerald-950/20 p-3 rounded-xl border border-emerald-500/20">
                        {il}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {currentSection.practical_examples && (
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center gap-2 text-emerald-400 border-b border-slate-800 pb-3">
                  <FileCheck className="w-5 h-5" />
                  <h3 className="text-lg font-bold font-serif text-white">Practical Real-World Example</h3>
                </div>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed italic bg-emerald-950/20 p-5 rounded-2xl border border-emerald-500/20">
                  &ldquo;{currentSection.practical_examples}&rdquo;
                </p>
              </div>
            )}

            {currentSection.key_points && currentSection.key_points.length > 0 && (
              <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center gap-2 text-amber-400 border-b border-slate-800 pb-3">
                  <BookOpen className="w-5 h-5" />
                  <h3 className="text-lg font-bold font-serif text-white">Key Takeaways & Ingredients</h3>
                </div>
                <ul className="space-y-2.5">
                  {currentSection.key_points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {currentSection.punishment_or_remedy && (
              <div className="p-6 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-rose-300">
                    Prescribed Statutory Punishment / Civil Remedy
                  </h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{currentSection.punishment_or_remedy}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: OLD VS NEW LAW COMPARISON */}
        {activeTab === 'COMPARE' && (
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold font-serif text-white flex items-center gap-2">
              <GitCompare className="w-5 h-5 text-amber-400" />
              Statutory Cross-Walk & Side-by-Side Comparison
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
                        <div className="text-xs font-mono text-amber-400">
                          {currentSection.law?.short_name} — Sec {currentSection.section_number}
                        </div>
                        <div className="font-bold text-white">{currentSection.title}</div>
                        <p className="text-xs text-slate-300 leading-relaxed">{currentSection.statutory_text}</p>
                      </div>
                      <Link
                        to={`/sections/${ref.section.id}`}
                        className="p-4 rounded-xl bg-slate-900 border border-amber-500/30 hover:border-amber-400 transition space-y-2 block"
                      >
                        <div className="text-xs font-mono text-emerald-400">
                          {ref.section.law?.short_name} — Sec {ref.section.section_number}
                        </div>
                        <div className="font-bold text-white">{ref.section.title}</div>
                        <p className="text-xs text-slate-300 leading-relaxed">{ref.section.statutory_text}</p>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: STATE AMENDMENTS */}
        {activeTab === 'STATES' && (
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold font-serif text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-amber-400" />
              State-Specific Amendments & Local Rules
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
                        selectedState === code
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-950 text-slate-300 border border-slate-800'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                {selectedState && (
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-slate-200 leading-relaxed">
                    {currentSection.state_amendments[selectedState]}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: LANDMARK JUDGMENTS */}
        {activeTab === 'JUDGMENTS' && (
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold font-serif text-white flex items-center gap-2">
              <Gavel className="w-5 h-5 text-amber-400" />
              Interpreting Supreme Court & High Court Precedents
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
        )}

        {/* CONTEXT-AWARE GROUNDED AI ASSISTANT */}
        <AskLegalAIDrawer
          sectionId={currentSection.id}
          sectionLabel={`${currentSection.law?.short_name || 'Act'} Sec. ${currentSection.section_number}`}
        />

        {/* CONNECT WITH AN ADVOCATE CTA */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-900 border border-amber-500/40 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1">
            <h4 className="text-xl font-bold text-white font-serif">
              Facing an issue under {currentSection.section_number}?
            </h4>
            <p className="text-xs text-slate-300 max-w-md">
              Connect with registered advocates specializing in {currentSection.law?.category?.name || 'this practice area'} for confidential guidance.
            </p>
          </div>
          <Link to={`/advocates?practice_area=${encodeURIComponent(currentSection.law?.category?.name || '')}`}>
            <Button variant="primary" size="md" className="shrink-0 shadow-lg shadow-amber-500/20">
              <Users className="w-4 h-4 mr-2" /> Find Advocate for this Law
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SectionDetailPage;
