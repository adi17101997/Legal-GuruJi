const express = require('express');
const router = express.Router();
const lawyerController = require('../controllers/lawyer.controller');
const { updateLawyerProfileValidator, setAvailabilityValidator } = require('../validators/lawyer.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

/**
 * @openapi
 * /lawyers:
 *   get:
 *     summary: Search and filter associated verified lawyers
 *     tags: [Lawyers]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *       - in: query
 *         name: practice_area
 *         schema: { type: string }
 *       - in: query
 *         name: location
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: List of lawyers
 */
router.get('/', lawyerController.getLawyers);

/**
 * @openapi
 * /lawyers/profile/me:
 *   get:
 *     summary: Get logged-in lawyer profile & availabilities
 *     tags: [Lawyers]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lawyer profile
 */
router.get('/profile/me', authenticate, authorize('LAWYER'), lawyerController.getMyProfile);

/**
 * @openapi
 * /lawyers/availability:
 *   post:
 *     summary: Update lawyer weekly consultation availability
 *     tags: [Lawyers]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Availability schedule updated
 */
router.post('/availability', authenticate, authorize('LAWYER'), setAvailabilityValidator, validate, lawyerController.setAvailability);

/**
 * @openapi
 * /lawyers/verification:
 *   post:
 *     summary: Submit Bar Council verification details & certificates
 *     tags: [Lawyers]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       201:
 *         description: Verification submitted
 */
router.post('/verification', authenticate, authorize('LAWYER'), lawyerController.submitVerification);

/**
 * @openapi
 * /lawyers/{id}:
 *   get:
 *     summary: Get single lawyer public profile
 *     tags: [Lawyers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Lawyer details
 */
router.get('/:id', lawyerController.getLawyerById);

module.exports = router;
