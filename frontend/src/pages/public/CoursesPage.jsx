import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Search, ArrowRight, GraduationCap, Award } from 'lucide-react';
import { fetchCoursesRequest } from '../../store/slices/courseSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Pagination from '../../components/common/Pagination';

const CoursesPage = () => {
  const dispatch = useDispatch();
  const { courses, total, meta, loading } = useSelector((state) => state.courses);
  const { categories } = useSelector((state) => state.legalCategory);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [page, setPage] = useState(0);
  const SIZE = 10;

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(
      fetchCoursesRequest({
        search,
        category_id: selectedCategory,
        difficulty,
        page,
        size: SIZE,
      })
    );
  }, [dispatch, search, selectedCategory, difficulty, page]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Header */}
      <section className="bg-navy-950 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="gold" size="sm">
            Legal Literacy Academy
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Self-Paced Legal Education Courses
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Democratizing Indian law for students, citizens, and legal enthusiasts with modules, landmark judgments, and interactive quizzes.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 z-10 w-full">
        <Card className="p-4 sm:p-6 shadow-xl border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search courses (e.g. Criminal Law, Consumer...)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
              />
            </div>

            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
              >
                <option value="">All Levels</option>
                <option value="BEGINNER">Beginner (Citizen Friendly)</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
              </select>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        {loading ? (
          <LoadingSpinner text="Loading courses..." />
        ) : courses.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title="No courses found"
            description="Try changing your search keywords or category filters."
            actionLabel="Reset Filters"
            onAction={() => {
              setSearch('');
              setSelectedCategory('');
              setDifficulty('');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="p-0 overflow-hidden flex flex-col justify-between">
                <div>
                  <img
                    src={course.thumbnail_url || 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=600'}
                    alt={course.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="gold" size="xs">
                        {course.difficulty}
                      </Badge>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {course.estimated_duration_minutes} Mins
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-navy-900 line-clamp-2 mb-2">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4">
                      {course.description}
                    </p>

                    <div className="text-xs text-slate-400">
                      Author: <span className="font-semibold text-slate-700">{course.author?.full_name || 'LegalGuruji Faculty'}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Free Course
                  </span>
                  <Link to={`/courses/${course.slug}`}>
                    <Button variant="primary" size="sm">
                      Enroll & Start <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </main>

      <Footer />
    </div>
  );
};

export default CoursesPage;
