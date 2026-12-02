import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Scale,
  BookOpen,
  FolderTree,
  FileText,
  Search,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  Calendar,
  Building,
  ShieldCheck,
  Printer,
  Copy,
  Check,
  Share2,
  ExternalLink,
  Sparkles,
  Info,
  ListOrdered,
  Layers,
  FileCheck,
  Eye,
  Maximize2
} from 'lucide-react';
import { fetchLawDetailRequest } from '../../store/slices/lawSlice';
import axiosInstance from '../../services/axiosInstance';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionDetailModal from '../../components/common/SectionDetailModal';
import AskLegalAIDrawer from '../../components/common/AskLegalAIDrawer';

const LawDetailPage = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  // State
  const [viewMode, setViewMode] = useState('bareact'); // 'bareact' | 'decoded' | 'reader'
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

  useEffect(() => {
    if (id) {
      dispatch(fetchLawDetailRequest(id));
      axiosInstance
        .get(`/laws/${id}/toc`)
        .then((res) => {
          const toc = res?.data;
          setTocData(toc || null);
          const firstSec =
            toc?.chapters?.[0]?.sections?.[0] || toc?.sections?.[0] || null;
          if (firstSec?.id) {
            loadReaderSection(firstSec.id);
          }
        })
        .catch(() => setTocData(null));
    }
  }, [dispatch, id]);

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

  const handleGenerateExplanation = async (secId) => {
    setAiExplainLoading(true);
    try {
      const res = await axiosInstance.post(`/ai/sections/${secId}/explain`, {});
      const explanation = res?.data?.explanation;
      if (explanation) {
        setActiveReaderSection((prev) => (prev ? { ...prev, layman_explanation: explanation } : prev));
      }
    } finally {
      setAiExplainLoading(false);
    }
  };

  useEffect(() => {
    const q = searchParams.get('search');
    if (q) setSectionSearch(q);
  }, [searchParams]);

  // Copy section text to clipboard
  const handleCopy = (sec, e) => {
    if (e) e.stopPropagation();
    const textToCopy = `${sec.section_number}: ${sec.title}\n\n${sec.statutory_text}\n\n[LegalGuruji - Indian Legal Knowledge Platform]`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(sec.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Toggle layman explanation under statutory text
  const toggleExplanation = (secId, e) => {
    if (e) e.stopPropagation();
    setExpandedExplanations((prev) => ({
      ...prev,
      [secId]: !prev[secId]
    }));
  };

  // Print function
  const handlePrint = () => {
    window.print();
  };

  // Filter sections by search
  const filterSections = (sections) => {
    if (!sectionSearch.trim()) return sections || [];
    const q = sectionSearch.toLowerCase();
    return (sections || []).filter(
      (s) =>
        s.section_number.toLowerCase().includes(q) ||
        s.title.toLowerCase().includes(q) ||
        (s.statutory_text && s.statutory_text.toLowerCase().includes(q)) ||
        (s.layman_explanation && s.layman_explanation.toLowerCase().includes(q))
    );
  };

  // Total sections list across all chapters for sequential modal browsing
  const allSectionsList = useMemo(() => {
    if (!currentLaw) return [];
    let list = [];
    if (currentLaw.chapters && currentLaw.chapters.length > 0) {
      currentLaw.chapters.forEach((chap) => {
        if (chap.sections) list.push(...chap.sections);
      });
    }
    if (currentLaw.sections && currentLaw.sections.length > 0) {
      list.push(...currentLaw.sections);
    }
    return list;
  }, [currentLaw]);

  // Modal navigation indices
  const currentModalIndex = useMemo(() => {
    if (!activeModalSection || allSectionsList.length === 0) return -1;
    return allSectionsList.findIndex((s) => s.id === activeModalSection.id);
  }, [activeModalSection, allSectionsList]);

  const hasPrevSection = currentModalIndex > 0;
  const hasNextSection = currentModalIndex >= 0 && currentModalIndex < allSectionsList.length - 1;

  const handlePrevSection = () => {
    if (hasPrevSection) {
      setActiveModalSection(allSectionsList[currentModalIndex - 1]);
    }
  };

  const handleNextSection = () => {
    if (hasNextSection) {
      setActiveModalSection(allSectionsList[currentModalIndex + 1]);
    }
  };

  if (loading || !currentLaw) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-14 h-14 rounded-full bg-slate-800 mx-auto" />
          <p className="text-sm text-slate-400 font-serif">Loading statutory Bare Act & official gazette...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 lg:py-14 print:bg-white print:text-black print:py-0">
      
      {/* Interactive Section / Article Detail Popup Modal */}
      <SectionDetailModal
        isOpen={!!activeModalSection}
        onClose={() => setActiveModalSection(null)}
        section={activeModalSection}
        law={currentLaw}
        onPrev={handlePrevSection}
        onNext={handleNextSection}
        hasPrev={hasPrevSection}
        hasNext={hasNextSection}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 print:max-w-none print:px-0">
        
        {/* Navigation Breadcrumb & Actions Bar (Hidden on print) */}
        <div className="flex flex-wrap items-center justify-between gap-4 print:hidden border-b border-slate-850 pb-4">
          <Link
            to="/laws"
            className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to All Statutory Acts
          </Link>

          <div className="flex items-center gap-2.5">
            {/* View Mode Toggle */}
            <div className="bg-slate-900 border border-slate-750 p-1 rounded-xl flex items-center gap-1 shadow-inner">
              <button
                onClick={() => setViewMode('bareact')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'bareact'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>📜 Official Bare Act View</span>
              </button>
              <button
                onClick={() => setViewMode('decoded')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'decoded'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>💡 Decoded Study Cards</span>
              </button>
              <button
                onClick={() => setViewMode('reader')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                  viewMode === 'reader'
                    ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <FolderTree className="w-3.5 h-3.5" />
                <span>⚖️ 3-Pane AI Reader</span>
              </button>
            </div>

            {/* Print / Export PDF Button */}
            <button
              onClick={handlePrint}
              className="p-2 sm:px-3 sm:py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-750 transition-all text-xs font-semibold flex items-center gap-1.5 shadow-md"
              title="Print or Save Bare Act as PDF"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* OFFICIAL LEGISLATIVE ACT HEADER (PDF / GAZETTE STYLE) */}
        {/* ========================================================================= */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 text-center print:border-none print:shadow-none print:p-4 print:bg-white">
          <div className="flex flex-wrap items-center justify-center gap-2 print:hidden">
            <Badge variant="warning">{currentLaw.category?.name || 'Statutory Code'}</Badge>
            {currentLaw.status && <Badge variant="success">{currentLaw.status.replace('_', ' ')}</Badge>}
            <span className="text-xs font-mono text-slate-400 font-semibold">{currentLaw.jurisdiction || 'ALL INDIA'}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-serif tracking-wide uppercase leading-tight print:text-black">
              {currentLaw.title}
            </h1>
            <div className="w-24 h-0.5 bg-amber-500/60 mx-auto print:bg-black" />
            <p className="text-sm font-serif font-bold text-amber-400 print:text-black tracking-widest uppercase">
              {currentLaw.act_number || `ACT NO. OF ${currentLaw.year}`}
            </p>
            {currentLaw.enactment_date && (
              <p className="text-xs font-serif text-slate-400 italic print:text-gray-700">
                [{new Date(currentLaw.enactment_date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}]
              </p>
            )}
          </div>

          {currentLaw.objective_preamble && (
            <div className="max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl bg-slate-950/70 border border-slate-800 text-xs sm:text-sm text-slate-300 font-serif italic leading-relaxed text-center print:bg-gray-50 print:text-black print:border-gray-300">
              <strong>Preamble:</strong> &ldquo;{currentLaw.objective_preamble}&rdquo;
            </div>
          )}

          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-4xl mx-auto print:text-gray-600">
            {currentLaw.description}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* 3-PANE AI BARE ACT READER (LAZY TOC + ACTIVE SECTION + GROUNDED AI) */}
        {/* ========================================================================= */}
        {viewMode === 'reader' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print:hidden">
            {/* Left Pane: Filterable Lazy TOC */}
            <div className="lg:col-span-3 rounded-2xl bg-slate-900 border border-slate-800 p-4 space-y-3 max-h-[75vh] overflow-y-auto">
              <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
                Table of Contents
              </div>
              <input
                type="text"
                value={sectionSearch}
                onChange={(e) => setSectionSearch(e.target.value)}
                placeholder="Filter sections..."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500"
              />
              <div className="space-y-1.5">
                {[
                  ...((tocData?.chapters || []).flatMap((ch) => ch.sections || [])),
                  ...(tocData?.sections || []),
                ]
                  .filter(
                    (s) =>
                      !sectionSearch.trim() ||
                      s.section_number.toLowerCase().includes(sectionSearch.toLowerCase()) ||
                      s.title.toLowerCase().includes(sectionSearch.toLowerCase())
                  )
                  .map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => loadReaderSection(sec.id)}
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

            {/* Center Pane: Active Section Reader */}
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
                      <h3 className="text-lg font-bold text-white font-serif mt-2">
                        {activeReaderSection.title}
                      </h3>
                    </div>
                    <Link
                      to={`/sections/${activeReaderSection.id}`}
                      className="text-xs text-amber-400 hover:underline shrink-0"
                    >
                      Full Page →
                    </Link>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-200 font-serif whitespace-pre-line leading-relaxed">
                    {activeReaderSection.statutory_text}
                  </div>

                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        Plain-Language Guide
                      </span>
                      <button
                        type="button"
                        onClick={() => handleGenerateExplanation(activeReaderSection.id)}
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

            {/* Right Pane: Context-Aware Grounded AI */}
            <div className="lg:col-span-4">
              <AskLegalAIDrawer
                sectionId={activeReaderSection?.id || null}
                sectionLabel={
                  activeReaderSection
                    ? `${currentLaw.short_name || 'Act'} Sec. ${activeReaderSection.section_number}`
                    : null
                }
              />
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* ARRANGEMENT OF SECTIONS (TABLE OF CONTENTS ACCORDION) */}
        {/* ========================================================================= */}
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
                  {currentLaw.chapters?.length || 0} Chapters &bull; {allSectionsList.length} Statutory Sections (Click any section to preview popup)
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
            <div className="p-6 sm:p-8 space-y-6 max-h-[500px] overflow-y-auto custom-scrollbar bg-slate-950/40">
              {currentLaw.chapters && currentLaw.chapters.length > 0 ? (
                currentLaw.chapters.map((chap) => (
                  <div key={chap.id} className="space-y-2 border-b border-slate-850/60 pb-4 last:border-none">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-mono font-bold text-amber-400 uppercase">
                        {chap.chapter_number}
                      </span>
                      <span className="text-xs font-serif font-bold text-slate-200 uppercase">
                        {chap.title}
                      </span>
                    </div>

                    {chap.sections && chap.sections.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-1 pl-3">
                        {chap.sections.map((sec) => (
                          <button
                            key={sec.id}
                            onClick={() => setActiveModalSection(sec)}
                            className="text-xs text-slate-400 hover:text-amber-400 text-left flex items-start gap-1.5 transition-colors py-1 px-2 rounded-lg hover:bg-slate-900/80 group"
                          >
                            <span className="font-mono font-bold text-amber-500/90 group-hover:text-amber-400 shrink-0">
                              {sec.section_number}.
                            </span>
                            <span className="truncate group-hover:underline">{sec.title}</span>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-500 italic pl-3">
                        {chap.description || 'Statutory provisions / Repealed'}
                      </p>
                    )}
                  </div>
                ))
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {currentLaw.sections?.map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => setActiveModalSection(sec)}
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

        {/* ========================================================================= */}
        {/* REAL-TIME SEARCH BAR WITHIN ACT */}
        {/* ========================================================================= */}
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

        {/* ========================================================================= */}
        {/* MAIN BODY: VIEW MODE 1 — OFFICIAL BARE ACT GAZETTE (PDF FORMAT) */}
        {/* ========================================================================= */}
        {viewMode === 'bareact' && (
          <div className="space-y-10">
            {currentLaw.chapters && currentLaw.chapters.length > 0 ? (
              currentLaw.chapters.map((chap) => {
                const matchedSections = filterSections(chap.sections);
                if (matchedSections.length === 0 && sectionSearch.trim()) return null;

                return (
                  <div
                    key={chap.id}
                    className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6 print:bg-white print:border-none print:shadow-none print:p-0 print:space-y-4"
                  >
                    {/* Chapter Official Heading */}
                    <div className="text-center border-b border-slate-800 pb-5 space-y-1 print:border-b-2 print:border-black">
                      <h2 className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase print:text-black">
                        {chap.chapter_number}
                      </h2>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white font-serif uppercase tracking-wide print:text-black">
                        {chap.title}
                      </h3>
                      {chap.description && (
                        <p className="text-xs text-slate-400 font-serif italic max-w-2xl mx-auto print:text-gray-600">
                          {chap.description}
                        </p>
                      )}
                    </div>

                    {/* Section-by-Section Official Bare Act Layout */}
                    <div className="space-y-8 divide-y divide-slate-850 print:divide-gray-300">
                      {matchedSections.map((sec) => (
                        <div
                          key={sec.id}
                          id={`section-${sec.id}`}
                          className="pt-6 first:pt-0 space-y-4 scroll-mt-24 group"
                        >
                          {/* Top Bar for Section */}
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div className="space-y-1">
                              <h4
                                onClick={() => setActiveModalSection(sec)}
                                className="text-base sm:text-lg font-bold text-white font-serif leading-snug hover:text-amber-400 cursor-pointer transition-colors print:text-black flex items-center gap-2"
                              >
                                <span className="font-mono text-amber-400 mr-1 print:text-black">
                                  {sec.section_number}.
                                </span>
                                <span>{sec.title}</span>
                              </h4>
                            </div>

                            {/* Section Quick Actions */}
                            <div className="flex items-center gap-2 print:hidden opacity-80 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={(e) => handleCopy(sec, e)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-amber-400 transition-colors text-xs flex items-center gap-1"
                                title="Copy Statutory Text"
                              >
                                {copiedId === sec.id ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    <span className="text-[10px] text-emerald-400">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span className="text-[10px]">Copy</span>
                                  </>
                                )}
                              </button>

                              <button
                                onClick={() => setActiveModalSection(sec)}
                                className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-colors text-xs flex items-center gap-1"
                                title="Open Detailed Article Popup"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                                <span className="text-[10px] font-bold">Popup</span>
                              </button>

                              <Link
                                to={`/laws/${currentLaw.id}/sections/${sec.id}`}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-amber-400 transition-colors text-xs flex items-center gap-1"
                                title="Open Dedicated Section Analysis Page"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span className="text-[10px]">Deep Dive</span>
                              </Link>
                            </div>
                          </div>

                          {/* Official Statutory Text (Indented & Formatted) */}
                          <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800/80 text-sm sm:text-base text-slate-200 font-serif leading-relaxed whitespace-pre-line print:bg-white print:border-none print:text-black print:p-0">
                            {sec.statutory_text}
                          </div>

                          {/* Toggleable Decoded Explanation Box */}
                          <div className="print:hidden space-y-2">
                            <button
                              onClick={(e) => toggleExplanation(sec.id, e)}
                              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 transition-colors"
                            >
                              <Info className="w-3.5 h-3.5" />
                              <span>
                                {expandedExplanations[sec.id]
                                  ? 'Hide Plain-Language Explanation'
                                  : '💡 Show Plain-Language Explanation & Judicial Doctrines'}
                              </span>
                            </button>

                            {expandedExplanations[sec.id] && (
                              <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/20 space-y-3 animate-in fade-in slide-in-from-top-1">
                                <div>
                                  <h5 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
                                    Layman Meaning:
                                  </h5>
                                  <p className="text-xs text-slate-300 leading-relaxed">
                                    {sec.layman_explanation}
                                  </p>
                                </div>

                                {sec.practical_examples && (
                                  <div>
                                    <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                                      Practical Example:
                                    </h5>
                                    <p className="text-xs text-slate-400 italic leading-relaxed">
                                      {sec.practical_examples}
                                    </p>
                                  </div>
                                )}

                                {sec.key_points && sec.key_points.length > 0 && (
                                  <div>
                                    <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1">
                                      Key Legal Points:
                                    </h5>
                                    <ul className="list-disc list-inside text-xs text-slate-400 space-y-0.5">
                                      {sec.key_points.map((pt, idx) => (
                                        <li key={idx}>{pt}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : null}

            {/* Direct Sections (if law has no chapter hierarchy) */}
            {(!currentLaw.chapters || currentLaw.chapters.length === 0) && currentLaw.sections && currentLaw.sections.length > 0 && (
              <div className="p-6 sm:p-10 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
                <div className="space-y-8 divide-y divide-slate-850">
                  {filterSections(currentLaw.sections).map((sec) => (
                    <div key={sec.id} id={`section-${sec.id}`} className="pt-6 first:pt-0 space-y-4 scroll-mt-24 group">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4
                          onClick={() => setActiveModalSection(sec)}
                          className="text-base sm:text-lg font-bold text-white font-serif leading-snug hover:text-amber-400 cursor-pointer transition-colors flex items-center gap-2"
                        >
                          <span className="font-mono text-amber-400 mr-1">{sec.section_number}.</span>
                          <span>{sec.title}</span>
                        </h4>
                        <div className="flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => handleCopy(sec, e)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-amber-400 transition-colors text-xs flex items-center gap-1"
                          >
                            {copiedId === sec.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            <span className="text-[10px]">{copiedId === sec.id ? 'Copied' : 'Copy'}</span>
                          </button>
                          <button
                            onClick={() => setActiveModalSection(sec)}
                            className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 transition-colors text-xs flex items-center gap-1"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                            <span className="text-[10px] font-bold">Popup</span>
                          </button>
                        </div>
                      </div>
                      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950 border border-slate-800/80 text-sm sm:text-base text-slate-200 font-serif leading-relaxed whitespace-pre-line">
                        {sec.statutory_text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* MAIN BODY: VIEW MODE 2 — DECODED STUDY CARDS & PRACTICE */}
        {/* ========================================================================= */}
        {viewMode === 'decoded' && (
          <div className="space-y-8">
            {currentLaw.chapters && currentLaw.chapters.length > 0 ? (
              currentLaw.chapters.map((chap) => {
                const matchedSections = filterSections(chap.sections);
                if (matchedSections.length === 0 && sectionSearch.trim()) return null;

                return (
                  <div key={chap.id} className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
                    <div className="border-b border-slate-800 pb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                        {chap.chapter_number}
                      </span>
                      <h2 className="text-xl font-bold text-white font-serif mt-0.5">
                        {chap.title}
                      </h2>
                      {chap.description && (
                        <p className="text-xs text-slate-400 mt-1">{chap.description}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {matchedSections.map((sec) => (
                        <div
                          key={sec.id}
                          onClick={() => setActiveModalSection(sec)}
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

                            <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-serif">
                              {sec.title}
                            </h3>

                            <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                              {sec.layman_explanation || sec.statutory_text}
                            </p>

                            {sec.practical_examples && (
                              <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400 italic">
                                <strong>Example:</strong> {sec.practical_examples}
                              </div>
                            )}
                          </div>

                          <div className="pt-3 border-t border-slate-850 flex items-center justify-between">
                            <button
                              onClick={(e) => handleCopy(sec, e)}
                              className="text-[11px] font-semibold text-slate-400 hover:text-amber-400 flex items-center gap-1"
                            >
                              {copiedId === sec.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              <span>{copiedId === sec.id ? 'Copied' : 'Copy'}</span>
                            </button>

                            <button
                              onClick={() => setActiveModalSection(sec)}
                              className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 group-hover:translate-x-1 transition-all"
                            >
                              <span>Open Full Popup Details</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })
            ) : null}

            {/* Direct Sections Decoded Cards */}
            {(!currentLaw.chapters || currentLaw.chapters.length === 0) && currentLaw.sections && currentLaw.sections.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filterSections(currentLaw.sections).map((sec) => (
                  <div
                    key={sec.id}
                    onClick={() => setActiveModalSection(sec)}
                    className="p-5 rounded-2xl bg-slate-950 border border-slate-800/90 hover:border-amber-500/50 transition-all flex flex-col justify-between space-y-3 group cursor-pointer"
                  >
                    <div className="space-y-2">
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                        {sec.section_number}
                      </span>
                      <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors font-serif">
                        {sec.title}
                      </h3>
                      <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                        {sec.layman_explanation || sec.statutory_text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default LawDetailPage;
