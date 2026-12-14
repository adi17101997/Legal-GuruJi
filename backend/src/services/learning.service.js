const { Op } = require('sequelize');
const { Course, Module, Lesson, Quiz, Question, Answer, UserProgress, LegalCategory, User } = require('../models');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');
const progressHelper = require('./learning/learningProgress.helper');

class LearningService {
  async getCourses(query = {}) {
    const { category_id, difficulty, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { status: 'PUBLISHED' };
    if (category_id) where.category_id = category_id;
    if (difficulty) where.difficulty = difficulty;
    if (search) where[Op.or] = [{ title: { [Op.like]: `%${search}%` } }, { description: { [Op.like]: `%${search}%` } }];

    const result = await Course.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug', 'icon'] },
        { model: User, as: 'author', attributes: ['id', 'full_name'] },
        { model: Module, as: 'modules', attributes: ['id', 'title', 'order_index'], include: [{ model: Lesson, as: 'lessons', attributes: ['id', 'title', 'slug', 'order_index', 'read_time_minutes'] }] },
      ],
      order: [['is_featured', 'DESC'], ['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });
    return { ...result, meta: buildPaginationMeta(result.count, page, size) };
  }

  async getCourseBySlug(slug, userId = null) {
    const quizInclude = {
      model: Quiz,
      as: 'quizzes',
      include: [{ model: Question, as: 'questions', attributes: ['id', 'question_text', 'points'], include: [{ model: Answer, as: 'answers', attributes: ['id', 'answer_text'] }] }],
    };
    const course = await Course.findOne({
      where: { slug },
      include: [
        { model: LegalCategory, as: 'category' },
        { model: User, as: 'author', attributes: ['id', 'full_name', 'avatar_url'] },
        {
          model: Module,
          as: 'modules',
          include: [
            { model: Lesson, as: 'lessons', attributes: ['id', 'title', 'slug', 'order_index', 'read_time_minutes'] },
            { ...quizInclude, attributes: ['id', 'title', 'passing_score'] },
          ],
        },
        quizInclude,
      ],
      order: [
        [{ model: Module, as: 'modules' }, 'order_index', 'ASC'],
        [{ model: Module, as: 'modules' }, { model: Lesson, as: 'lessons' }, 'order_index', 'ASC'],
      ],
    });
    if (!course) {
      const error = new Error('Course not found');
      error.statusCode = 404;
      throw error;
    }
    const userProgress = userId ? await UserProgress.findOne({ where: { user_id: userId, course_id: course.id } }) : null;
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
      include: [{ model: Module, as: 'module', where: { course_id: course.id } }],
    });
    if (!lesson) {
      const error = new Error('Lesson not found');
      error.statusCode = 404;
      throw error;
    }

    let userProgress = null;
    if (userId) {
      const [progress] = await UserProgress.findOrCreate({
        where: { user_id: userId, course_id: course.id },
        defaults: { user_id: userId, course_id: course.id, completed_lessons: [], quiz_scores: {}, completion_percentage: 0 },
      });
      progress.last_accessed_lesson_id = lesson.id;
      progress.last_accessed_at = new Date();
      await progress.save();
      userProgress = progress;
    }
    return { lesson, course, userProgress };
  }
}

Object.assign(LearningService.prototype, progressHelper);

module.exports = new LearningService();
