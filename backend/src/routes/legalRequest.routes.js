const express = require('express');
const router = express.Router();
const legalRequestController = require('../controllers/legalRequest.controller');
const { createLegalRequestValidator, updateStatusValidator } = require('../validators/legalRequest.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate, optionalAuthenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

/**
 * @openapi
 * /legal-requests:
 *   post:
 *     summary: Submit a new guided legal assistance request (Generates unique LG-YYYY-XXXXXX ID)
 *     tags: [Legal Requests]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       201:
 *         description: Request submitted
 */
router.post('/', optionalAuthenticate, createLegalRequestValidator, validate, legalRequestController.create);

/**
 * @openapi
 * /legal-requests:
 *   get:
 *     summary: List legal requests (scoped to logged-in user or all for admin)
 *     tags: [Legal Requests]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of legal requests
 */
router.get('/', authenticate, legalRequestController.getMyRequests);

/**
 * @openapi
 * /legal-requests/{id}:
 *   get:
 *     summary: Get legal assistance request details & timeline
 *     tags: [Legal Requests]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Request details
 */
router.get('/:id', authenticate, legalRequestController.getById);

/**
 * @openapi
 * /legal-requests/{id}/assign:
 *   post:
 *     summary: Assign a lawyer to a legal assistance request (Admin only)
 *     tags: [Legal Requests]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lawyer assigned
 */
router.post('/:id/assign', authenticate, authorize('ADMIN', 'OWNER'), legalRequestController.assignLawyer);

/**
 * @openapi
 * /legal-requests/{id}/status:
 *   patch:
 *     summary: Update legal request status
 *     tags: [Legal Requests]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch('/:id/status', authenticate, updateStatusValidator, validate, legalRequestController.updateStatus);

module.exports = router;
