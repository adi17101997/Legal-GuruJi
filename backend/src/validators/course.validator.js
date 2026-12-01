const { body } = require('express-validator');

const createCourseValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Course title is required')
    .isLength({ min: 3, max: 200 }),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Course description is required'),
  body('category_id')
    .notEmpty()
    .withMessage('Category ID is required')
    .isInt(),
  body('difficulty')
    .optional()
    .isIn(['BEGINNER', 'INTERMEDIATE', 'ADVANCED']),
  body('estimated_duration_minutes')
    .optional()
    .isInt({ min: 1 })
];

const createLessonValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Lesson title is required'),
  body('content_markdown')
    .trim()
    .notEmpty()
    .withMessage('Lesson content is required')
];

const submitQuizValidator = [
  body('answers')
    .isObject()
    .withMessage('Answers object mapping questionId to answerId is required')
];

module.exports = {
  createCourseValidator,
  createLessonValidator,
  submitQuizValidator
};
