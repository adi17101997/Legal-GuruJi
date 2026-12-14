const { Course, Module, Lesson, Quiz, Question, Answer, UserProgress, LegalCategory, User } = require('../models');
const { Op } = require('sequelize');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

class LearningService {
  async getCourses(query = {}) {
    const { category_id, difficulty, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { status: 'PUBLISHED' };
    if (category_id) where.category_id = category_id;
    if (difficulty) where.difficulty = difficulty;
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } }
      ];
    }

    const result = await Course.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug', 'icon'] },
        { model: User, as: 'author', attributes: ['id', 'full_name'] },
        {
          model: Module,
          as: 'modules',
          attributes: ['id', 'title', 'order_index'],
          include: [{ model: Lesson, as: 'lessons', attributes: ['id', 'title', 'slug', 'order_index', 'read_time_minutes'] }]
        }
      ],
      order: [['is_featured', 'DESC'], ['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true
    });

    return {
      ...result,
      meta: buildPaginationMeta(result.count, page, size),
    };
  }

  async getCourseBySlug(slug, userId = null) {
    const course = await Course.findOne({
      where: { slug },
      include: [
        { model: LegalCategory, as: 'category' },
        { model: User, as: 'author', attributes: ['id', 'full_name', 'avatar_url'] },
        {
          model: Module,
          as: 'modules',
          include: [
            {
              model: Lesson,
              as: 'lessons',
              attributes: ['id', 'title', 'slug', 'order_index', 'read_time_minutes']
            },
            {
              model: Quiz,
              as: 'quizzes',
              attributes: ['id', 'title', 'passing_score'],
              include: [
                {
                  model: Question,
                  as: 'questions',
                  attributes: ['id', 'question_text', 'points'],
                  include: [{ model: Answer, as: 'answers', attributes: ['id', 'answer_text'] }]
                }
              ]
            }
          ]
        },
        {
          model: Quiz,
          as: 'quizzes',
          include: [
            {
              model: Question,
              as: 'questions',
              attributes: ['id', 'question_text', 'points'],
              include: [{ model: Answer, as: 'answers', attributes: ['id', 'answer_text'] }]
            }
          ]
        }
      ],
      order: [
        [{ model: Module, as: 'modules' }, 'order_index', 'ASC'],
        [{ model: Module, as: 'modules' }, { model: Lesson, as: 'lessons' }, 'order_index', 'ASC']
      ]
    });

    if (!course) {
      const error = new Error('Course not found');
      error.statusCode = 404;
      throw error;
    }

    let userProgress = null;
    if (userId) {
      userProgress = await UserProgress.findOne({
        where: { user_id: userId, course_id: course.id }
      });
    }

    return { course, userProgress };
  }

  async getLesson(courseSlug, lessonSlug, userId = null) {
    const course = await Course.findOne({ where: { slug: courseSlug } });
    if (!course) {
      const error = new Error('Course not found');
      error.statusCode = 404;
      throw error;
    }

    const lesson = await Lesson.findOne({
      where: { slug: lessonSlug },
      include: [
        {
          model: Module,
          as: 'module',
          where: { course_id: course.id }
        }
      ]
    });

    if (!lesson) {
      const error = new Error('Lesson not found');
      error.statusCode = 404;
      throw error;
    }

    let userProgress = null;
    if (userId) {
      let [progress] = await UserProgress.findOrCreate({
        where: { user_id: userId, course_id: course.id },
        defaults: {
          user_id: userId,
          course_id: course.id,
          completed_lessons: [],
          quiz_scores: {},
          completion_percentage: 0
        }
      });
      progress.last_accessed_lesson_id = lesson.id;
      progress.last_accessed_at = new Date();
      await progress.save();
      userProgress = progress;
    }

    return { lesson, course, userProgress };
  }

  async markLessonCompleted(userId, courseId, lessonId) {
    let [progress] = await UserProgress.findOrCreate({
      where: { user_id: userId, course_id: courseId },
      defaults: {
        user_id: userId,
        course_id: courseId,
        completed_lessons: [],
        quiz_scores: {},
        completion_percentage: 0
      }
    });

    let completed = Array.isArray(progress.completed_lessons) ? [...progress.completed_lessons] : [];
    if (!completed.includes(lessonId)) {
      completed.push(lessonId);
    }
    progress.completed_lessons = completed;

    // Calculate total lessons in course
    const totalLessons = await Lesson.count({
      include: [{ model: Module, as: 'module', where: { course_id: courseId } }]
    });

    const percentage = totalLessons > 0 ? Math.min(100, Math.round((completed.length / totalLessons) * 100)) : 100;
    progress.completion_percentage = percentage;
    if (percentage >= 100) {
      progress.is_completed = true;
    }
    progress.last_accessed_lesson_id = lessonId;
    progress.last_accessed_at = new Date();
    await progress.save();

    return progress;
  }

  async submitQuiz(userId, quizId, submittedAnswers) {
    const quiz = await Quiz.findByPk(quizId, {
      include: [
        {
          model: Question,
          as: 'questions',
          include: [{ model: Answer, as: 'answers' }]
        }
      ]
    });

    if (!quiz) {
      const error = new Error('Quiz not found');
      error.statusCode = 404;
      throw error;
    }

    let totalPoints = 0;
    let earnedPoints = 0;
    const questionResults = [];

    quiz.questions.forEach(question => {
      totalPoints += question.points || 1;
      const selectedAnswerId = submittedAnswers[question.id];
      const correctAnswer = question.answers.find(a => a.is_correct);
      const isCorrect = correctAnswer && correctAnswer.id === parseInt(selectedAnswerId, 10);

      if (isCorrect) {
        earnedPoints += question.points || 1;
      }

      questionResults.push({
        question_id: question.id,
        question_text: question.question_text,
        explanation: question.explanation,
        selected_answer_id: selectedAnswerId,
        correct_answer_id: correctAnswer ? correctAnswer.id : null,
        is_correct: isCorrect
      });
    });

    const scorePercentage = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 100;
    const passed = scorePercentage >= (quiz.passing_score || 70);

    // Update user progress
    let [progress] = await UserProgress.findOrCreate({
      where: { user_id: userId, course_id: quiz.course_id },
      defaults: {
        user_id: userId,
        course_id: quiz.course_id,
        completed_lessons: [],
        quiz_scores: {},
        completion_percentage: 0
      }
    });

    const scores = typeof progress.quiz_scores === 'object' ? { ...progress.quiz_scores } : {};
    scores[quizId] = scorePercentage;
    progress.quiz_scores = scores;
    await progress.save();

    return {
      quiz_id: quiz.id,
      title: quiz.title,
      score_percentage: scorePercentage,
      passed,
      passing_score: quiz.passing_score,
      total_points: totalPoints,
      earned_points: earnedPoints,
      results: questionResults
    };
  }

  async getUserLearning(userId) {
    return await UserProgress.findAll({
      where: { user_id: userId },
      include: [
        {
          model: Course,
          as: 'course',
          include: [{ model: LegalCategory, as: 'category' }]
        }
      ],
      order: [['last_accessed_at', 'DESC']]
    });
  }
}

module.exports = new LearningService();
