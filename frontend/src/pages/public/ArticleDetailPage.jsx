import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  BookOpen,
  Clock,
  User,
  ArrowLeft,
  Scale,
  Calendar,
  Share2,
  Bookmark,
  Users,
  GraduationCap,
  Landmark,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { fetchArticleDetailRequest } from '../../store/slices/articleSlice';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();

  const { currentArticle, loading } = useSelector((state) => state.articles);

  useEffect(() => {
    if (slug) {
      dispatch(fetchArticleDetailRequest(slug));
    }
  }, [dispatch, slug]);

  if (loading || !currentArticle) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-24 text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-12 h-12 rounded-full bg-slate-800 mx-auto" />
          <p className="text-sm text-slate-400 font-medium">Loading educational curriculum module...</p>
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
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6 text-slate-200 text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans backdrop-blur-md">
          {currentArticle.content_markdown}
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
