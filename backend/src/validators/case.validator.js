const { body } = require('express-validator');

const createCaseValidator = [
  body('client_id')
    .notEmpty()
    .withMessage('Client ID is required')
    .isInt(),
  body('legal_category_id')
    .notEmpty()
    .withMessage('Legal category is required')
    .isInt(),
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Case title is required')
    .isLength({ min: 5, max: 200 }),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Case description is required'),
  body('priority')
    .optional()
    .isIn(['LOW', 'MEDIUM', 'HIGH', 'URGENT']),
  body('status')
    .optional()
    .isIn(['NEW', 'ACTIVE', 'ON_HOLD', 'RESOLVED', 'CLOSED'])
];

const createCaseNoteValidator = [
  body('note_content')
    .trim()
    .notEmpty()
    .withMessage('Note content cannot be empty')
];

module.exports = {
  createCaseValidator,
  createCaseNoteValidator
};
