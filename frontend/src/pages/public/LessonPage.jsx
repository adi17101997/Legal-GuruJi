import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CheckCircle, Clock, ChevronLeft } from 'lucide-react';
import {
  fetchLessonRequest,
  markLessonCompleteRequest,
  submitQuizRequest,
  clearQuizResult,
} from '../../store/slices/courseSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import LessonQuizSection from '../../components/courses/LessonQuizSection';

const LessonPage = () => {
  const { courseSlug, lessonSlug } = useParams();
  const dispatch = useDispatch();
  const { currentLesson, currentCourse, userProgress, quizResult, loading } = useSelector((state) => state.courses);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    dispatch(fetchLessonRequest({ courseSlug, lessonSlug }));
    dispatch(clearQuizResult());
  }, [dispatch, courseSlug, lessonSlug]);

  const handleMarkComplete = () => {
    if (!isAuthenticated) {
      alert('Please log in to track and save your course completion progress.');
      return;
    }
    dispatch(markLessonCompleteRequest({ courseId: currentCourse.id, lessonId: currentLesson.id }));
  };

  const handleQuizAnswerSelect = (questionId, answerId) => {
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: answerId }));
  };

  const handleQuizSubmit = (quizId) => {
    if (!isAuthenticated) {
      alert('Please log in to submit your quiz and record your score.');
      return;
    }
    dispatch(submitQuizRequest({ quizId, answers: selectedAnswers }));
  };

  if (loading || !currentLesson) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center"><LoadingSpinner text="Loading lesson study material..." /></div>
        <Footer />
      </div>
    );
  }

  const isCompleted = userProgress?.completed_lessons?.includes(currentLesson.id);
  const quizzes = currentCourse?.quizzes || currentCourse?.modules?.flatMap((m) => m.quizzes || []) || [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <div className="bg-navy-900 text-slate-200 py-4 px-4 sm:px-8 border-b border-navy-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to={`/courses/${courseSlug}`} className="flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 font-semibold">
            <ChevronLeft className="w-4 h-4" /> Back to Course Syllabus
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-400 hidden sm:inline">{currentCourse?.title}</span>
            <Badge variant="gold" size="xs">{userProgress?.completion_percentage || 0}% Done</Badge>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-10">
        <div className="space-y-3">
          <span className="text-xs font-bold text-gold-600 uppercase tracking-widest">{currentLesson.module?.title || 'Course Lesson'}</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 leading-tight">{currentLesson.title}</h1>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> {currentLesson.read_time_minutes} Mins Reading</span>
            {isCompleted && <span className="text-emerald-700 font-semibold flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Completed</span>}
          </div>
        </div>

        <Card className="p-8 sm:p-12 prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-6">
          <div className="whitespace-pre-line text-sm sm:text-base leading-relaxed">{currentLesson.content_markdown}</div>
        </Card>

        <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 shadow-xs gap-4">
          <div>
            <h4 className="text-sm font-bold text-navy-900">Finished studying this lesson?</h4>
            <p className="text-xs text-slate-500">Mark it as completed to update your learning progress and unlock your certificate track.</p>
          </div>
          <Button onClick={handleMarkComplete} variant={isCompleted ? 'secondary' : 'gold'} size="md" className="font-semibold shadow-xs">
            {isCompleted ? <><CheckCircle className="w-4 h-4 mr-1.5 text-emerald-600" /> Lesson Marked Complete</> : 'Mark as Completed'}
          </Button>
        </div>

        <LessonQuizSection
          quizzes={quizzes}
          quizResult={quizResult}
          selectedAnswers={selectedAnswers}
          onSelect={handleQuizAnswerSelect}
          onSubmit={handleQuizSubmit}
        />
      </main>
      <Footer />
    </div>
  );
};

export default LessonPage;
