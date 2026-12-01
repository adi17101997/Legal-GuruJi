import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Scale, BookOpen, FileText, ArrowRight, ShieldCheck, Users, ChevronRight } from 'lucide-react';
import { fetchCategoryDetailRequest } from '../../store/slices/legalCategorySlice';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';

const CategoryDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { selectedCategory, loading } = useSelector((state) => state.legalCategories);

  useEffect(() => {
    dispatch(fetchCategoryDetailRequest(slug));
  }, [dispatch, slug]);

  if (loading || !selectedCategory) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-20 text-center">
        <div className="animate-pulse space-y-4">
          <div className="w-12 h-12 rounded-full bg-slate-800 mx-auto" />
          <p className="text-sm text-slate-400">Loading category details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans py-12">
      {/* Header */}
      <section className="text-white py-12 border-b border-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Badge variant="warning" size="sm">
            Legal Discipline
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            {selectedCategory.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {selectedCategory.description}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link to="/legal-help">
              <Button variant="primary" size="md">
                Get Legal Help in {selectedCategory.name} <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <Link to={`/advocates?practice_area=${encodeURIComponent(selectedCategory.name)}`}>
              <Button variant="secondary" size="md">
                <Users className="w-4 h-4 mr-2" /> Find {selectedCategory.name} Advocates
              </Button>
            </Link>
            <Link to={`/laws?category_id=${selectedCategory.id}`}>
              <Button variant="outline" size="md" className="border-amber-500/40 text-amber-300">
                <Scale className="w-4 h-4 mr-2" /> View Bare Acts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full space-y-12">
        {/* Related Articles */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2 font-serif">
              <FileText className="w-5 h-5 text-amber-400" /> Articles & Explanations in {selectedCategory.name}
            </h2>
            <Link to="/articles" className="text-xs font-semibold text-amber-400 hover:text-amber-300">
              View All Articles →
            </Link>
          </div>

          {(selectedCategory.articles || []).length === 0 ? (
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center text-xs text-slate-400">
              Articles for this category are being prepared by the legal editorial team.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {selectedCategory.articles.map((art) => (
                <div key={art.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between shadow-lg">
                  <div>
                    <h3 className="text-base font-bold text-white mb-2">{art.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">{art.excerpt}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-500">Citizen Guide</span>
                    <Link
                      to={`/articles/${art.slug}`}
                      className="text-xs font-bold text-amber-400 hover:text-amber-300 inline-flex items-center"
                    >
                      Read Guide <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CategoryDetailPage;
