const learningService = require('../services/learning.service');
const { Course, Module, Lesson, Quiz, Question, Answer } = require('../models');
const { successResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');

class CourseController {
  async getCourses(req, res, next) {
    try {
      const result = await learningService.getCourses(req.query);
      return successResponse(res, 'Courses retrieved', result.rows, 200, { total: result.count });
    } catch (error) {
      next(error);
    }
  }

  async getCourseBySlug(req, res, next) {
    try {
      const userId = req.user ? req.user.id : null;
      const result = await learningService.getCourseBySlug(req.params.slug, userId);
      return successResponse(res, 'Course details', result);
    } catch (error) {
      next(error);
    }
  }

  async getLesson(req, res, next) {
    try {
      const userId = req.user ? req.user.id : null;
      const result = await learningService.getLesson(req.params.courseSlug, req.params.lessonSlug, userId);
      return successResponse(res, 'Lesson details', result);
    } catch (error) {
      next(error);
    }
  }

  async markLessonCompleted(req, res, next) {
    try {
      const { courseId, lessonId } = req.body;
      const progress = await learningService.markLessonCompleted(req.user.id, courseId, lessonId);
      return successResponse(res, 'Lesson completed', progress);
    } catch (error) {
      next(error);
    }
  }

  async submitQuiz(req, res, next) {
    try {
      const { answers } = req.body;
      const quizResult = await learningService.submitQuiz(req.user.id, req.params.quizId, answers);
      await logAudit(req, 'SUBMIT_QUIZ', 'Quiz', req.params.quizId, `Quiz score: ${quizResult.score_percentage}%`);
      return successResponse(res, 'Quiz submitted and evaluated', quizResult);
    } catch (error) {
      next(error);
    }
  }

  async getMyLearning(req, res, next) {
    try {
      const progressList = await learningService.getUserLearning(req.user.id);
      return successResponse(res, 'My learning progress', progressList);
    } catch (error) {
      next(error);
    }
  }

  // Admin authoring endpoints
  async createCourse(req, res, next) {
    try {
      const slug = req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now();
      const course = await Course.create({
        ...req.body,
        category_id: req.body.category_id || req.body.legal_category_id || 1,
        slug,
        author_id: req.user.id
      });
      return successResponse(res, 'Course created', course, 201);
    } catch (error) {
      next(error);
    }
  }

  async createModule(req, res, next) {
    try {
      const module = await Module.create({
        ...req.body,
        course_id: req.params.courseId
      });
      return successResponse(res, 'Module created', module, 201);
    } catch (error) {
      next(error);
    }
  }

  async createLesson(req, res, next) {
    try {
      const slug = req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const lesson = await Lesson.create({
        ...req.body,
        slug,
        module_id: req.params.moduleId
      });
      return successResponse(res, 'Lesson created', lesson, 201);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CourseController();
