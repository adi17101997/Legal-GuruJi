const express = require('express');
const router = express.Router();
const caseController = require('../controllers/case.controller');
const { createCaseValidator, createCaseNoteValidator } = require('../validators/case.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

/**
 * @openapi
 * /cases:
 *   post:
 *     summary: Create a formal legal case (Lawyer/Admin only)
 *     tags: [Cases]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       201:
 *         description: Case created
 */
router.post('/', authenticate, authorize('LAWYER', 'ADMIN', 'OWNER'), createCaseValidator, validate, caseController.create);

/**
 * @openapi
 * /cases:
 *   get:
 *     summary: Retrieve cases list (scoped to role)
 *     tags: [Cases]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Cases list
 */
router.get('/', authenticate, caseController.getMyCases);

/**
 * @openapi
 * /cases/{id}:
 *   get:
 *     summary: Retrieve full case details, hearing dates, notes and associated documents
 *     tags: [Cases]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Case details
 */
router.get('/:id', authenticate, caseController.getById);

/**
 * @openapi
 * /cases/{id}/status:
 *   patch:
 *     summary: Update case status, court filing details & next hearing date
 *     tags: [Cases]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Case updated
 */
router.patch('/:id/status', authenticate, authorize('LAWYER', 'ADMIN', 'OWNER'), caseController.updateStatus);

/**
 * @openapi
 * /cases/{id}/notes:
 *   post:
 *     summary: Add note/update to case file
 *     tags: [Cases]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       201:
 *         description: Note added
 */
router.post('/:id/notes', authenticate, createCaseNoteValidator, validate, caseController.addNote);

module.exports = router;
