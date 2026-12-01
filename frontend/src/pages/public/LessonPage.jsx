import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  BookOpen,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  HelpCircle,
  Clock,
  Sparkles,
  Award,
  ChevronLeft
} from 'lucide-react';
import {
  fetchLessonRequest,
  markLessonCompleteRequest,
  submitQuizRequest,
  clearQuizResult
} from '../../store/slices/courseSlice';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const LessonPage = () => {
  const { courseSlug, lessonSlug } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentLesson, currentCourse, userProgress, quizResult, loading } = useSelector(
    (state) => state.courses
  );
  const { user, isAuthenticated } = useSelector((state) => state.auth);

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
    dispatch(
      markLessonCompleteRequest({
        courseId: currentCourse.id,
        lessonId: currentLesson.id,
      })
    );
  };

  const handleQuizAnswerSelect = (questionId, answerId) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerId,
    }));
  };

  const handleQuizSubmit = (quizId) => {
    if (!isAuthenticated) {
      alert('Please log in to submit your quiz and record your score.');
      return;
    }
    dispatch(
      submitQuizRequest({
        quizId,
        answers: selectedAnswers,
      })
    );
  };

  if (loading || !currentLesson) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner text="Loading lesson study material..." />
        </div>
        <Footer />
      </div>
    );
  }

  const isCompleted = userProgress?.completed_lessons?.includes(currentLesson.id);
  const quizzes = currentCourse?.quizzes || currentCourse?.modules?.flatMap((m) => m.quizzes || []) || [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Top Header Bar */}
      <div className="bg-navy-900 text-slate-200 py-4 px-4 sm:px-8 border-b border-navy-800">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            to={`/courses/${courseSlug}`}
            className="flex items-center gap-1.5 text-xs text-gold-400 hover:text-gold-300 font-semibold"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Course Syllabus
          </Link>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-400 hidden sm:inline">{currentCourse?.title}</span>
            <Badge variant="gold" size="xs">
              {userProgress?.completion_percentage || 0}% Done
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full space-y-10">
        {/* Lesson Title Card */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-gold-600 uppercase tracking-widest">
            {currentLesson.module?.title || 'Course Lesson'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy-900 leading-tight">
            {currentLesson.title}
          </h1>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> {currentLesson.read_time_minutes} Mins Reading
            </span>
            {isCompleted && (
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Completed
              </span>
            )}
          </div>
        </div>

        {/* Lesson Body */}
        <Card className="p-8 sm:p-12 prose prose-slate max-w-none text-slate-800 leading-relaxed space-y-6">
          <div className="whitespace-pre-line text-sm sm:text-base leading-relaxed">
            {currentLesson.content_markdown}
          </div>
        </Card>

        {/* Mark Completed Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-white rounded-2xl border border-slate-200 shadow-xs gap-4">
          <div>
            <h4 className="text-sm font-bold text-navy-900">Finished studying this lesson?</h4>
            <p className="text-xs text-slate-500">
              Mark it as completed to update your learning progress and unlock your certificate track.
            </p>
          </div>
          <Button
            onClick={handleMarkComplete}
            variant={isCompleted ? 'secondary' : 'gold'}
            size="md"
            className="font-semibold shadow-xs"
          >
            {isCompleted ? (
              <>
                <CheckCircle className="w-4 h-4 mr-1.5 text-emerald-600" /> Lesson Marked Complete
              </>
            ) : (
              'Mark as Completed'
            )}
          </Button>
        </div>

        {/* Interactive Quizzes Section */}
        {quizzes.length > 0 && (
          <div className="space-y-6 pt-6 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-gold-500" />
              <h2 className="text-xl font-bold text-navy-900">Statutory Knowledge Assessment</h2>
            </div>

            {quizzes.map((quiz) => (
              <Card key={quiz.id} className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-base font-bold text-navy-900">{quiz.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{quiz.description}</p>
                </div>

                {/* Quiz Result Display */}
                {quizResult && quizResult.quiz_id === quiz.id && (
                  <div
                    className={`p-6 rounded-2xl border text-center space-y-2 ${
                      quizResult.passed
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <Award className="w-10 h-10 mx-auto text-current" />
                    <h4 className="text-base font-bold">
                      {quizResult.passed ? 'Congratulations! You Passed!' : 'Assessment Incomplete'}
                    </h4>
                    <p className="text-2xl font-black font-mono">
                      Your Score: {quizResult.score_percentage}%
                    </p>
                    <p className="text-xs">
                      Passing requirement: {quizResult.passing_score}% • Earned {quizResult.earned_points} of{' '}
                      {quizResult.total_points} Points
                    </p>
                  </div>
                )}

                {/* Questions */}
                <div className="space-y-6">
                  {(quiz.questions || []).map((question, qIdx) => {
                    const result = quizResult?.results?.find((r) => r.question_id === question.id);

                    return (
                      <div key={question.id} className="p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3">
                        <p className="text-xs sm:text-sm font-bold text-navy-900">
                          {qIdx + 1}. {question.question_text}
                        </p>

                        {/* Options */}
                        <div className="space-y-2">
                          {(question.answers || []).map((ans) => {
                            const isSelected = selectedAnswers[question.id] === ans.id;
                            const isCorrectChoice = result && ans.id === result.correct_answer_id;

                            return (
                              <button
                                key={ans.id}
                                type="button"
                                onClick={() => handleQuizAnswerSelect(question.id, ans.id)}
                                className={`w-full p-3 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between ${
                                  isSelected
                                    ? 'border-navy-900 bg-navy-900 text-white'
                                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                                } ${isCorrectChoice ? 'ring-2 ring-emerald-500' : ''}`}
                              >
                                <span>{ans.answer_text}</span>
                                {isCorrectChoice && (
                                  <Badge variant="success" size="xs">
                                    Correct Answer
                                  </Badge>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explanation reveal after submit */}
                        {result && result.explanation && (
                          <div className="p-3 bg-white rounded-lg border border-slate-200 text-[11px] text-slate-600 mt-2">
                            <span className="font-bold text-navy-900 block mb-0.5">Explanation:</span>
                            {result.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <Button
                    onClick={() => handleQuizSubmit(quiz.id)}
                    variant="primary"
                    size="md"
                    className="w-full sm:w-auto"
                  >
                    Submit Quiz Answers <Sparkles className="w-4 h-4 ml-1.5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default LessonPage;
