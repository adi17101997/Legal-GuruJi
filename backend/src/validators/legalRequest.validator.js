const { body } = require('express-validator');

const createLegalRequestValidator = [
  body('legal_category_id')
    .notEmpty()
    .withMessage('Legal category is required')
    .isInt()
    .withMessage('Valid legal category ID is required'),
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Brief summary or subject is required')
    .isLength({ min: 5, max: 200 })
    .withMessage('Title must be between 5 and 200 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Detailed description of legal problem is required')
    .isLength({ min: 20 })
    .withMessage('Please describe your legal problem in at least 20 characters'),
  body('state')
    .trim()
    .notEmpty()
    .withMessage('State is required'),
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City is required'),
  body('incident_date')
    .optional()
    .isISO8601()
    .withMessage('Incident date must be a valid date (YYYY-MM-DD)'),
  body('has_fir')
    .optional()
    .isBoolean(),
  body('has_court_case')
    .optional()
    .isBoolean(),
  body('has_legal_notice')
    .optional()
    .isBoolean(),
  body('is_urgent')
    .optional()
    .isBoolean(),
  body('contact_phone')
    .optional()
    .trim()
];

const updateStatusValidator = [
  body('status')
    .notEmpty()
    .withMessage('Status is required')
    .isIn([
      'NEW',
      'UNDER_REVIEW',
      'LAWYER_ASSIGNED',
      'CONSULTATION_PENDING',
      'IN_PROGRESS',
      'RESOLVED',
      'CLOSED',
      'CANCELLED'
    ])
    .withMessage('Invalid legal request status')
];

module.exports = {
  createLegalRequestValidator,
  updateStatusValidator
};
