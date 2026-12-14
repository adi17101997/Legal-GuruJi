import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Scale, ArrowLeft, Users, GitCompare, MapPin, Gavel, Languages } from 'lucide-react';
import { fetchSectionDetailRequest } from '../../store/slices/lawSlice';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import AskLegalAIDrawer from '../../components/common/AskLegalAIDrawer';
import SectionReaderTab from '../../components/sectionDetail/SectionReaderTab';
import { SectionCompareTab, SectionStatesTab, SectionJudgmentsTab } from '../../components/sectionDetail/SectionExtraTabs';

const SectionDetailPage = () => {
  const { lawId, sectionId, id } = useParams();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('READER');
  const [language, setLanguage] = useState('EN');
  const [selectedState, setSelectedState] = useState(null);
  const { currentSection, loading } = useSelector((state) => state.laws);

  useEffect(() => {
    const idToFetch = sectionId || id || lawId;
    if (idToFetch) dispatch(fetchSectionDetailRequest(idToFetch));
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
    ...(currentSection.outgoingReferences || []).map((r) => ({ id: `out-${r.id}`, relation: r.relation_type, notes: r.notes, section: r.targetSection })),
    ...(currentSection.incomingReferences || []).map((r) => ({ id: `in-${r.id}`, relation: r.relation_type, notes: r.notes, section: r.sourceSection })),
  ].filter((r) => r.section);
  const judgments = currentSection.judgments || [];
  const displayTitle = language === 'HI' && currentSection.hindi_title ? currentSection.hindi_title : currentSection.title;
  const displayText = language === 'HI' && currentSection.hindi_statutory_text ? currentSection.hindi_statutory_text : currentSection.statutory_text;

  const tabs = [
    { id: 'READER', label: 'Bare Act & Layman Guide', icon: Scale },
    { id: 'COMPARE', label: `Old ↔ New Comparison (${crossRefs.length})`, icon: GitCompare },
    { id: 'STATES', label: `State Amendments (${stateKeys.length})`, icon: MapPin },
    { id: 'JUDGMENTS', label: `Landmark Judgments (${judgments.length})`, icon: Gavel },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to={currentSection.law ? `/laws/${currentSection.law.id}` : '/laws'} className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-amber-400">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to {currentSection.law?.short_name || 'Act Index'}
          </Link>
          <div className="flex items-center gap-3">
            <button onClick={() => setLanguage(language === 'EN' ? 'HI' : 'EN')} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-amber-300 hover:border-amber-500/50 transition">
              <Languages className="w-3.5 h-3.5" />{language === 'EN' ? 'Switch to हिन्दी' : 'Switch to English'}
            </button>
            <span className="text-xs font-mono text-amber-400 hidden sm:inline">{currentSection.law?.title}</span>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="warning">{currentSection.section_number}</Badge>
            {currentSection.law?.status && <Badge variant={currentSection.law.status === 'REPEALED' ? 'danger' : 'info'}>{currentSection.law.status}</Badge>}
            {currentSection.is_cognizable !== null && <Badge variant={currentSection.is_cognizable ? 'danger' : 'default'}>{currentSection.is_cognizable ? 'Cognizable Offence' : 'Non-Cognizable'}</Badge>}
            {currentSection.is_bailable !== null && <Badge variant={currentSection.is_bailable ? 'info' : 'warning'}>{currentSection.is_bailable ? 'Bailable' : 'Non-Bailable'}</Badge>}
            {currentSection.triable_by_court && <Badge variant="default">{currentSection.triable_by_court}</Badge>}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif leading-tight">{currentSection.section_number}: {displayTitle}</h1>
          <p className="text-xs font-mono text-slate-400">Under: {currentSection.law?.title} {currentSection.chapter ? `(${currentSection.chapter.title})` : ''}</p>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
          {tabs.map(({ id: tabId, label, icon: Icon }) => (
            <button
              key={tabId}
              onClick={() => setActiveTab(tabId)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === tabId ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20' : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-amber-500/40'
              }`}
            >
              <Icon className="w-4 h-4" />{label}
            </button>
          ))}
        </div>

        {activeTab === 'READER' && <SectionReaderTab section={currentSection} language={language} displayText={displayText} />}
        {activeTab === 'COMPARE' && <SectionCompareTab section={currentSection} crossRefs={crossRefs} />}
        {activeTab === 'STATES' && <SectionStatesTab stateKeys={stateKeys} selectedState={selectedState} setSelectedState={setSelectedState} amendments={currentSection.state_amendments} />}
        {activeTab === 'JUDGMENTS' && <SectionJudgmentsTab judgments={judgments} />}

        <AskLegalAIDrawer sectionId={currentSection.id} sectionLabel={`${currentSection.law?.short_name || 'Act'} Sec. ${currentSection.section_number}`} />

        <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-900 border border-amber-500/40 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1">
            <h4 className="text-xl font-bold text-white font-serif">Facing an issue under {currentSection.section_number}?</h4>
            <p className="text-xs text-slate-300 max-w-md">Connect with registered advocates specializing in {currentSection.law?.category?.name || 'this practice area'} for confidential guidance.</p>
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
