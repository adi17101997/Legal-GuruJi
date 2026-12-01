import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  BookOpen,
  Clock,
  Award,
  CheckCircle,
  PlayCircle,
  FileText,
  HelpCircle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { fetchCourseDetailRequest } from '../../store/slices/courseSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const CourseDetailPage = () => {
  const { slug } = useParams();
  const dispatch = useDispatch();
  const { currentCourse, userProgress, loading } = useSelector((state) => state.courses);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchCourseDetailRequest(slug));
  }, [dispatch, slug]);

  if (loading || !currentCourse) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner text="Loading course details..." />
        </div>
        <Footer />
      </div>
    );
  }

  const completedLessons = userProgress?.completed_lessons || [];
  const completionPercentage = userProgress?.completion_percentage || 0;

  // Find first lesson link
  const firstModule = currentCourse.modules?.[0];
  const firstLesson = firstModule?.lessons?.[0];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Header */}
      <section className="bg-navy-950 text-white py-14 border-b border-navy-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="gold" size="sm">
                  {currentCourse.category?.name}
                </Badge>
                <Badge variant="default" size="sm" className="bg-navy-800 text-slate-200 border-navy-700">
                  {currentCourse.difficulty}
                </Badge>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                {currentCourse.title}
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentCourse.description}
              </p>

              <div className="flex items-center gap-6 pt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-gold-400" /> {currentCourse.estimated_duration_minutes} Mins Duration
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-gold-400" /> {currentCourse.modules?.length || 0} Comprehensive Modules
                </span>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="lg:col-span-4">
              <Card className="p-6 bg-navy-900 border-navy-700 text-white space-y-4">
                {userProgress && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Your Progress</span>
                      <span className="text-gold-400">{completionPercentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-navy-950 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-400 rounded-full transition-all duration-500"
                        style={{ width: `${completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {firstLesson ? (
                  <Link to={`/courses/${currentCourse.slug}/lessons/${firstLesson.slug}`}>
                    <Button variant="gold" size="md" className="w-full font-bold shadow-gold">
                      {userProgress ? 'Continue Learning' : 'Start Course Now'}{' '}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                ) : (
                  <Button variant="primary" size="md" disabled className="w-full">
                    Curriculum Pending
                  </Button>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Syllabus */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 w-full space-y-8">
        <div>
          <h2 className="text-xl font-bold text-navy-900 mb-2">Curriculum & Course Structure</h2>
          <p className="text-xs text-slate-500 mb-6">
            Detailed modular syllabus covering conceptual doctrines, statutory clauses, and assessment quizzes.
          </p>
        </div>

        <div className="space-y-6">
          {(currentCourse.modules || []).map((mod, modIdx) => (
            <Card key={mod.id} className="p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gold-600 font-bold">
                    Module {modIdx + 1}
                  </span>
                  <h3 className="text-base font-bold text-navy-900">{mod.title}</h3>
                </div>
                <span className="text-xs text-slate-400">{mod.lessons?.length || 0} Lessons</span>
              </div>

              {mod.description && (
                <p className="text-xs text-slate-600">{mod.description}</p>
              )}

              {/* Lesson Items */}
              <div className="space-y-2 pt-2">
                {(mod.lessons || []).map((lesson) => {
                  const isDone = completedLessons.includes(lesson.id);
                  return (
                    <Link
                      key={lesson.id}
                      to={`/courses/${currentCourse.slug}/lessons/${lesson.slug}`}
                      className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/60 hover:bg-white hover:border-slate-300 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                            isDone ? 'bg-emerald-100 text-emerald-700' : 'bg-navy-100 text-navy-900'
                          }`}
                        >
                          {isDone ? <CheckCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                        </div>
                        <span className="text-xs font-semibold text-slate-800 group-hover:text-navy-900">
                          {lesson.title}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {lesson.read_time_minutes} mins
                      </span>
                    </Link>
                  );
                })}

                {/* Quizzes attached to this module */}
                {(mod.quizzes || []).map((quiz) => (
                  <div
                    key={quiz.id}
                    className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-gold-500 text-white flex items-center justify-center">
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-navy-900">{quiz.title}</span>
                        <span className="block text-[10px] text-amber-900">
                          Passing score: {quiz.passing_score}% • {quiz.questions?.length || 0} Questions
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetailPage;
