import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Scale, ArrowRight, BookOpen, Users, ChevronRight } from 'lucide-react';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Badge from '../../components/common/Badge';
import Pagination from '../../components/common/Pagination';

const CategoriesPage = () => {
  const dispatch = useDispatch();
  const [page, setPage] = useState(0);
  const SIZE = 10;
  const { categories, total, meta, loading } = useSelector((state) => state.legalCategories);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ page, size: SIZE }));
  }, [dispatch, page]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans py-12">
      {/* Header */}
      <section className="text-white py-12 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="warning" size="sm">
            Indian Legal Jurisprudence
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            22 Legal Practice Areas
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Comprehensive statutory coverage across substantive and procedural Indian legal domains with specialized advocates and bare act guides.
          </p>
        </div>
      </section>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        {loading ? (
          <div className="py-20 text-center text-slate-400">Loading legal categories...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                      <Scale className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">
                        {cat.name}
                      </h3>
                      <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                        Domain #{cat.id}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <Link
                    to={`/advocates?practice_area=${encodeURIComponent(cat.name)}`}
                    className="text-xs text-slate-400 hover:text-amber-400"
                  >
                    Find Advocates
                  </Link>
                  <Link
                    to={`/laws?category_id=${cat.id}`}
                    className="inline-flex items-center text-xs font-bold text-amber-400 hover:text-amber-300"
                  >
                    View Bare Acts <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </main>
    </div>
  );
};

export default CategoriesPage;
