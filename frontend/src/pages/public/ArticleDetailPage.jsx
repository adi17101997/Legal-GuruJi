import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { BookOpen, Clock, ArrowLeft, GraduationCap, ChevronRight, AlertCircle } from 'lucide-react';
import { fetchArticleDetailRequest } from '../../store/slices/articleSlice';
import axiosInstance from '../../services/axiosInstance';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ArticleAiGuide from '../../components/articles/ArticleAiGuide';
import { renderFormattedLine } from '../../components/articles/markdownRenderer';

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { currentArticle, loading, error } = useSelector((state) => state.articles);
  const [aiGuide, setAiGuide] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (slug) dispatch(fetchArticleDetailRequest(slug));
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
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 text-center space-y-4">
        <div className="w-10 h-10 rounded-full border-2 border-amber-500 border-t-transparent animate-spin mx-auto" />
        <p className="text-sm text-slate-400 font-medium">Loading educational curriculum module...</p>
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
            <Button variant="primary" size="sm"><ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Syllabus Library</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-poppins selection:bg-amber-500 selection:text-slate-950 py-10 sm:py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Link to="/articles" className="inline-flex items-center text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Law Education Syllabus Library
        </Link>

        <div className="space-y-4 border-b border-slate-850 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="warning">{currentArticle.category?.name || 'Law Curriculum'}</Badge>
            {currentArticle.law && <Badge variant="default">{currentArticle.law.short_name || currentArticle.law.title}</Badge>}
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
              <GraduationCap className="w-4 h-4" /> Legal Education & Jurisprudence
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> {currentArticle.read_time_minutes || 8} min structured study
            </span>
          </div>
        </div>

        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-3 text-slate-200 text-sm sm:text-base leading-relaxed font-sans backdrop-blur-md">
          {String(currentArticle.content_markdown || '').split('\n').map((line, idx) => renderFormattedLine(line, idx))}
        </div>

        <ArticleAiGuide aiGuide={aiGuide} aiLoading={aiLoading} onRefresh={fetchAiGuide} />

        <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 text-xs text-slate-400 space-y-1">
          <p className="font-bold text-slate-300 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-amber-400" /> Academic & Educational Purpose Notice
          </p>
          <p className="leading-relaxed">
            This module is published exclusively for legal education, law curriculum study, and citizen statutory awareness. It does not constitute formal legal representation. For specific legal proceedings, connect with verified practicing advocates.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-lg font-bold text-white font-serif">Studying or facing an issue in this legal subject?</h3>
            <p className="text-xs text-slate-400 mt-1">Connect directly with verified advocates registered with State Bar Councils across India.</p>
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
