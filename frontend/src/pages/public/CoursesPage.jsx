import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search, GraduationCap } from 'lucide-react';
import { fetchCoursesRequest } from '../../store/slices/courseSlice';
import { fetchCategoriesRequest } from '../../store/slices/legalCategorySlice';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EmptyState from '../../components/common/EmptyState';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Pagination from '../../components/common/Pagination';
import CourseCard from '../../components/courses/CourseCard';

const SIZE = 10;

const CoursesPage = () => {
  const dispatch = useDispatch();
  const { courses, total, meta, loading } = useSelector((state) => state.courses);
  const { categories } = useSelector((state) => state.legalCategory);

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [page, setPage] = useState(0);

  useEffect(() => {
    dispatch(fetchCategoriesRequest({ all: true }));
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchCoursesRequest({ search, category_id: selectedCategory, difficulty, page, size: SIZE }));
  }, [dispatch, search, selectedCategory, difficulty, page]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      <section className="bg-navy-950 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Badge variant="gold" size="sm">Legal Literacy Academy</Badge>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Self-Paced Legal Education Courses</h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Democratizing Indian law for students, citizens, and legal enthusiasts with modules, landmark judgments, and interactive quizzes.
          </p>
        </div>
      </section>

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
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy-600 bg-white"
            >
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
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
        </Card>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full">
        {loading ? (
          <LoadingSpinner text="Loading courses..." />
        ) : courses.length === 0 ? (
          <EmptyState
            icon={GraduationCap}
            title="No courses found"
            description="Try changing your search keywords or category filters."
            actionLabel="Reset Filters"
            onAction={() => { setSearch(''); setSelectedCategory(''); setDifficulty(''); }}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => <CourseCard key={course.id} course={course} />)}
          </div>
        )}
        <Pagination meta={meta} page={page} size={SIZE} total={total} onPageChange={setPage} />
      </main>

      <Footer />
    </div>
  );
};

export default CoursesPage;
