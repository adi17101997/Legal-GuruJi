const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contact.controller');
const { body } = require('express-validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

/**
 * @openapi
 * /contact:
 *   post:
 *     summary: Submit public contact/inquiry form
 *     tags: [Contact]
 *     responses:
 *       201:
 *         description: Message received
 */
router.post(
  '/',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('subject').trim().notEmpty().withMessage('Subject is required'),
    body('message').trim().notEmpty().withMessage('Message is required')
  ],
  validate,
  contactController.submitContact
);

router.get('/', authenticate, authorize('ADMIN', 'OWNER'), contactController.getAllMessages);

module.exports = router;
