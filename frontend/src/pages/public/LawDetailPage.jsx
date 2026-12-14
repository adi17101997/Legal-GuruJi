import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { fetchLawDetailRequest } from '../../store/slices/lawSlice';
import axiosInstance from '../../services/axiosInstance';
import SectionDetailModal from '../../components/common/SectionDetailModal';
import LawDetailHeader from '../../components/lawDetail/LawDetailHeader';
import LawReaderPane from '../../components/lawDetail/LawReaderPane';
import LawArrangementAccordion from '../../components/lawDetail/LawArrangementAccordion';
import LawBareActView from '../../components/lawDetail/LawBareActView';
import LawDecodedView from '../../components/lawDetail/LawDecodedView';

const LawDetailPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const [viewMode, setViewMode] = useState('bareact');
  const [sectionSearch, setSectionSearch] = useState(searchParams.get('search') || '');
  const [showArrangement, setShowArrangement] = useState(true);
  const [copiedId, setCopiedId] = useState(null);
  const [expandedExplanations, setExpandedExplanations] = useState({});
  const [activeModalSection, setActiveModalSection] = useState(null);
  const [tocData, setTocData] = useState(null);
  const [activeReaderSection, setActiveReaderSection] = useState(null);
  const [readerLoading, setReaderLoading] = useState(false);
  const [aiExplainLoading, setAiExplainLoading] = useState(false);

  const { currentLaw, loading } = useSelector((state) => state.laws);

  const loadReaderSection = async (secId) => {
    setReaderLoading(true);
    try {
      const res = await axiosInstance.get(`/sections/${secId}`);
      setActiveReaderSection(res?.data || null);
    } catch {
      setActiveReaderSection(null);
    } finally {
      setReaderLoading(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    dispatch(fetchLawDetailRequest(id));
    axiosInstance
      .get(`/laws/${id}/toc`)
      .then((res) => {
        const toc = res?.data;
        setTocData(toc || null);
        const firstSec = toc?.chapters?.[0]?.sections?.[0] || toc?.sections?.[0] || null;
        if (firstSec?.id) loadReaderSection(firstSec.id);
      })
      .catch(() => setTocData(null));
  }, [dispatch, id]);

  useEffect(() => {
    const q = searchParams.get('search');
    if (q) setSectionSearch(q);
  }, [searchParams]);

  const handleGenerateExplanation = async (secId) => {
    setAiExplainLoading(true);
    try {
      const res = await axiosInstance.post(`/ai/sections/${secId}/explain`, {});
      const explanation = res?.data?.explanation;
      if (explanation) setActiveReaderSection((prev) => (prev ? { ...prev, layman_explanation: explanation } : prev));
    } finally {
      setAiExplainLoading(false);
    }
  };

  const handleCopy = (sec, e) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(`${sec.section_number}: ${sec.title}\n\n${sec.statutory_text}\n\n[LegalGuruji - Indian Legal Knowledge Platform]`);
    setCopiedId(sec.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleExplanation = (secId, e) => {
    if (e) e.stopPropagation();
    setExpandedExplanations((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const filterSections = (sections) => {
    if (!sectionSearch.trim()) return sections || [];
    const q = sectionSearch.toLowerCase();
    return (sections || []).filter(
      (s) =>
        s.section_number.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.statutory_text?.toLowerCase().includes(q) ||
        s.layman_explanation?.toLowerCase().includes(q)
    );
  };

  const allSectionsList = useMemo(() => {
    if (!currentLaw) return [];
    const list = [];
    currentLaw.chapters?.forEach((chap) => { if (chap.sections) list.push(...chap.sections); });
    if (currentLaw.sections) list.push(...currentLaw.sections);
    return list;
  }, [currentLaw]);

  const currentModalIndex = activeModalSection ? allSectionsList.findIndex((s) => s.id === activeModalSection.id) : -1;

  if (loading || !currentLaw) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-14 h-14 rounded-full bg-slate-800 mx-auto" />
          <p className="text-sm text-slate-400 font-serif">Loading statutory Bare Act &amp; official gazette...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 lg:py-14 print:bg-white print:text-black print:py-0">
      <SectionDetailModal
        isOpen={!!activeModalSection}
        onClose={() => setActiveModalSection(null)}
        section={activeModalSection}
        law={currentLaw}
        hasPrev={currentModalIndex > 0}
        hasNext={currentModalIndex >= 0 && currentModalIndex < allSectionsList.length - 1}
        onPrev={() => currentModalIndex > 0 && setActiveModalSection(allSectionsList[currentModalIndex - 1])}
        onNext={() => currentModalIndex < allSectionsList.length - 1 && setActiveModalSection(allSectionsList[currentModalIndex + 1])}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 print:max-w-none print:px-0">
        <LawDetailHeader law={currentLaw} viewMode={viewMode} setViewMode={setViewMode} onPrint={() => window.print()} />

        {viewMode === 'reader' && (
          <LawReaderPane
            law={currentLaw}
            tocData={tocData}
            sectionSearch={sectionSearch}
            setSectionSearch={setSectionSearch}
            activeReaderSection={activeReaderSection}
            readerLoading={readerLoading}
            aiExplainLoading={aiExplainLoading}
            onSelectSection={loadReaderSection}
            onGenerateExplanation={handleGenerateExplanation}
          />
        )}

        <LawArrangementAccordion
          law={currentLaw}
          totalSections={allSectionsList.length}
          showArrangement={showArrangement}
          setShowArrangement={setShowArrangement}
          onSelectSection={setActiveModalSection}
        />

        <div className="relative print:hidden">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={sectionSearch}
            onChange={(e) => setSectionSearch(e.target.value)}
            placeholder="Search within this Act (e.g. Article 226, Section 10, Free Consent, Fraud, Damages, Bailment, Agency)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xl"
          />
        </div>

        {viewMode === 'bareact' && (
          <LawBareActView
            law={currentLaw}
            sectionSearch={sectionSearch}
            filterSections={filterSections}
            copiedId={copiedId}
            expandedExplanations={expandedExplanations}
            onCopy={handleCopy}
            onOpenModal={setActiveModalSection}
            onToggleExplanation={toggleExplanation}
          />
        )}

        {viewMode === 'decoded' && (
          <LawDecodedView
            law={currentLaw}
            sectionSearch={sectionSearch}
            filterSections={filterSections}
            copiedId={copiedId}
            onCopy={handleCopy}
            onOpenModal={setActiveModalSection}
          />
        )}
      </div>
    </div>
  );
};

export default LawDetailPage;
