const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');
const { createCourseValidator, submitQuizValidator } = require('../validators/course.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

/**
 * @openapi
 * /courses:
 *   get:
 *     summary: Retrieve published legal education courses
 *     tags: [Courses]
 *     parameters:
 *       - in: query
 *         name: category_id
 *         schema: { type: integer }
 *       - in: query
 *         name: difficulty
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: List of courses
 */
router.get('/', courseController.getCourses);

/**
 * @openapi
 * /courses/my-learning:
 *   get:
 *     summary: Get logged-in user course progress and scores
 *     tags: [Courses]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: User learning dashboard
 */
router.get('/my-learning', authenticate, courseController.getMyLearning);

/**
 * @openapi
 * /courses/{slug}:
 *   get:
 *     summary: Get single course details with syllabus & modules
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Course details
 */
router.get('/:slug', courseController.getCourseBySlug);

/**
 * @openapi
 * /courses/{courseSlug}/lessons/{lessonSlug}:
 *   get:
 *     summary: View lesson content & study materials
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: courseSlug
 *         required: true
 *         schema: { type: string }
 *       - in: path
 *         name: lessonSlug
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Lesson details
 */
router.get('/:courseSlug/lessons/:lessonSlug', courseController.getLesson);

/**
 * @openapi
 * /courses/progress/lesson:
 *   post:
 *     summary: Mark lesson as completed
 *     tags: [Courses]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Progress updated
 */
router.post('/progress/lesson', authenticate, courseController.markLessonCompleted);

/**
 * @openapi
 * /courses/quizzes/{quizId}/submit:
 *   post:
 *     summary: Submit quiz answers and calculate results
 *     tags: [Courses]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: quizId
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Quiz evaluation result
 */
router.post('/quizzes/:quizId/submit', authenticate, submitQuizValidator, validate, courseController.submitQuiz);

// Admin course authoring
router.post('/', authenticate, authorize('ADMIN', 'OWNER'), createCourseValidator, validate, courseController.createCourse);
router.post('/:courseId/modules', authenticate, authorize('ADMIN', 'OWNER'), courseController.createModule);
router.post('/modules/:moduleId/lessons', authenticate, authorize('ADMIN', 'OWNER'), courseController.createLesson);

module.exports = router;
