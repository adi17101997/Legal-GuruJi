import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  BookOpen,
  Clock,
  ArrowLeft,
  GraduationCap,
  ChevronRight,
  Sparkles,
  Globe,
  ExternalLink,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { fetchArticleDetailRequest } from '../../store/slices/articleSlice';
import axiosInstance from '../../services/axiosInstance';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const renderFormattedLine = (line, idx) => {
  const trimmed = line.trim();
  if (!trimmed) return <div key={idx} className="h-2" />;

  if (trimmed.startsWith('## ')) {
    return (
      <h2 key={idx} className="text-xl font-bold text-amber-400 font-serif pt-4 pb-1 border-b border-slate-800">
        {trimmed.replace(/^##\s+/, '')}
      </h2>
    );
  }
  if (trimmed.startsWith('### ')) {
    return (
      <h3 key={idx} className="text-lg font-bold text-white font-serif pt-3">
        {trimmed.replace(/^###\s+/, '')}
      </h3>
    );
  }

  // Render inline **bold** segments safely
  const parts = trimmed.split(/(\*\*[^*]+\*\*)/g);
  const formatted = parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="text-white font-semibold">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );

  if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
    return (
      <div key={idx} className="flex items-start gap-2.5 pl-2">
        <span className="text-amber-400 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
        <p className="text-slate-200 leading-relaxed">{formatted.map((el, i) => (i === 0 && typeof el.props.children === 'string' ? <span key={i}>{el.props.children.replace(/^[-•]\s+/, '')}</span> : el))}</p>
      </div>
    );
  }

  return (
    <p key={idx} className="text-slate-200 leading-relaxed">
      {formatted}
    </p>
  );
};

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();

  const { currentArticle, loading, error } = useSelector((state) => state.articles);
  const [aiGuide, setAiGuide] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (slug) {
      dispatch(fetchArticleDetailRequest(slug));
    }
  }, [dispatch, slug]);

  const fetchAiGuide = useCallback(async () => {
    if (!slug) return;
    setAiLoading(true);
    try {
      const res = await axiosInstance.get(`/articles/${encodeURIComponent(slug)}/ai-guide`);
      setAiGuide(res?.data || null);
    } catch {
      setAiGuide(null);
    } finally {
      setAiLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (currentArticle?.slug === slug || (currentArticle && String(currentArticle.id) === String(slug))) {
      fetchAiGuide();
    }
  }, [currentArticle, slug, fetchAiGuide]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 text-center">
        <div className="space-y-4">
          <div className="w-10 h-10 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mx-auto" />
          <p className="text-sm text-slate-400 font-medium">Loading educational curriculum module...</p>
        </div>
      </div>
    );
  }

  if (error || !currentArticle) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
          <AlertCircle className="w-10 h-10 text-rose-400 mx-auto" />
          <h2 className="text-xl font-bold text-white font-serif">Syllabus Module Unavailable</h2>
          <p className="text-xs text-slate-400">{error || 'Could not load the requested syllabus module.'}</p>
          <Link to="/articles" className="inline-block">
            <Button variant="primary" size="sm">
              <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Syllabus Library
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Navigation Breadcrumb */}
        <Link
          to="/articles"
          className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Law Education Syllabus Library
        </Link>

        {/* Header */}
        <div className="space-y-4 border-b border-slate-850 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="warning">{currentArticle.category?.name || 'Law Curriculum'}</Badge>
            {currentArticle.law && (
              <Badge variant="default">{currentArticle.law.short_name || currentArticle.law.title}</Badge>
            )}
            <span className="px-3 py-0.5 rounded-full text-xs font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20 font-semibold">
              Academic Curriculum Module
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white font-serif leading-tight">
            {currentArticle.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-serif italic border-l-2 border-amber-500 pl-4 py-1">
            &ldquo;{currentArticle.excerpt}&rdquo;
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 font-mono">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <GraduationCap className="w-4 h-4" />
              Legal Education & Jurisprudence
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {currentArticle.read_time_minutes || 8} min structured study
            </span>
          </div>
        </div>

        {/* Syllabus Module Content */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-3 text-slate-200 text-sm sm:text-base leading-relaxed font-sans backdrop-blur-md">
          {String(currentArticle.content_markdown || '')
            .split('\n')
            .map((line, idx) => renderFormattedLine(line, idx))}
        </div>

        {/* Live AI & Web (ChatGPT / Gemini / Google) Study Guide */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white font-serif">
                AI &amp; Live Web Study Notes
              </h3>
              {aiGuide?.provider && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  {aiGuide.provider}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={fetchAiGuide}
              disabled={aiLoading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${aiLoading ? 'animate-spin' : ''}`} />
              {aiLoading ? 'Searching Web & AI...' : 'Refresh AI & Web Notes'}
            </button>
          </div>

          {aiLoading ? (
            <div className="py-6 flex items-center gap-3 text-xs text-slate-400">
              <div className="w-5 h-5 rounded-full border-2 border-amber-500 border-t-transparent animate-spin" />
              <span>Fetching live web context &amp; AI commentary for this syllabus module...</span>
            </div>
          ) : aiGuide ? (
            <div className="space-y-4">
              <div className="text-xs sm:text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                {aiGuide.ai_notes}
              </div>

              {Array.isArray(aiGuide.web_sources) && aiGuide.web_sources.length > 0 && (
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-400" /> Live Web References
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {aiGuide.web_sources.map((src, i) => (
                      <a
                        key={i}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 transition flex items-start justify-between gap-2 group"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-amber-300 group-hover:underline truncate">
                            {src.title}
                          </p>
                          {src.snippet && (
                            <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5">{src.snippet}</p>
                          )}
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-400">Click &ldquo;Refresh AI &amp; Web Notes&rdquo; to load live web and AI commentary.</p>
          )}
        </div>

        {/* Academic Purpose Disclaimer */}
        <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 text-xs text-slate-400 space-y-1">
          <p className="font-bold text-slate-300 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Academic & Educational Purpose Notice
          </p>
          <p className="leading-relaxed">
            This module is published exclusively for legal education, law curriculum study, and citizen statutory awareness. It does not constitute formal legal representation. For specific legal proceedings, connect with verified practicing advocates.
          </p>
        </div>

        {/* Connect with Specialized Advocate CTA */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-lg font-bold text-white font-serif">
              Studying or facing an issue in this legal subject?
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Connect directly with verified advocates registered with State Bar Councils across India.
            </p>
          </div>
          <Link to={`/advocates?practice_area=${encodeURIComponent(currentArticle.category?.name || '')}`}>
            <Button variant="primary" size="md">
              Find Advocate for this Subject <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ArticleDetailPage;
