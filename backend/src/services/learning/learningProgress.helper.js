const { Course, Module, Lesson, Quiz, Question, Answer, UserProgress, LegalCategory } = require('../../models');

async function markLessonCompleted(userId, courseId, lessonId) {
  const [progress] = await UserProgress.findOrCreate({
    where: { user_id: userId, course_id: courseId },
    defaults: { user_id: userId, course_id: courseId, completed_lessons: [], quiz_scores: {}, completion_percentage: 0 },
  });

  const completed = Array.isArray(progress.completed_lessons) ? [...progress.completed_lessons] : [];
  if (!completed.includes(lessonId)) completed.push(lessonId);
  progress.completed_lessons = completed;

  const totalLessons = await Lesson.count({
    include: [{ model: Module, as: 'module', where: { course_id: courseId } }],
  });
  const percentage = totalLessons > 0 ? Math.min(100, Math.round((completed.length / totalLessons) * 100)) : 100;
  progress.completion_percentage = percentage;
  if (percentage >= 100) progress.is_completed = true;
  progress.last_accessed_lesson_id = lessonId;
  progress.last_accessed_at = new Date();
  await progress.save();
  return progress;
}

async function submitQuiz(userId, quizId, submittedAnswers) {
  const quiz = await Quiz.findByPk(quizId, {
    include: [{ model: Question, as: 'questions', include: [{ model: Answer, as: 'answers' }] }],
  });
  if (!quiz) {
    const error = new Error('Quiz not found');
    error.statusCode = 404;
    throw error;
  }

  let totalPoints = 0;
  let earnedPoints = 0;
  const questionResults = quiz.questions.map((question) => {
    totalPoints += question.points || 1;
    const selectedAnswerId = submittedAnswers[question.id];
    const correctAnswer = question.answers.find((a) => a.is_correct);
    const isCorrect = correctAnswer && correctAnswer.id === parseInt(selectedAnswerId, 10);
    if (isCorrect) earnedPoints += question.points || 1;
    return {
      question_id: question.id,
      question_text: question.question_text,
      explanation: question.explanation,
      selected_answer_id: selectedAnswerId,
      correct_answer_id: correctAnswer ? correctAnswer.id : null,
      is_correct: isCorrect,
    };
  });

  const scorePercentage = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 100;
  const passed = scorePercentage >= (quiz.passing_score || 70);

  const [progress] = await UserProgress.findOrCreate({
    where: { user_id: userId, course_id: quiz.course_id },
    defaults: { user_id: userId, course_id: quiz.course_id, completed_lessons: [], quiz_scores: {}, completion_percentage: 0 },
  });
  const scores = typeof progress.quiz_scores === 'object' ? { ...progress.quiz_scores } : {};
  scores[quizId] = scorePercentage;
  progress.quiz_scores = scores;
  await progress.save();

  return {
    quiz_id: quiz.id, title: quiz.title, score_percentage: scorePercentage, passed,
    passing_score: quiz.passing_score, total_points: totalPoints, earned_points: earnedPoints,
    results: questionResults,
  };
}

async function getUserLearning(userId) {
  return UserProgress.findAll({
    where: { user_id: userId },
    include: [{ model: Course, as: 'course', include: [{ model: LegalCategory, as: 'category' }] }],
    order: [['last_accessed_at', 'DESC']],
  });
}

module.exports = { markLessonCompleted, submitQuiz, getUserLearning };
