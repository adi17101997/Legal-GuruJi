const { body } = require('express-validator');

const createCategoryValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Category name is required')
    .isLength({ max: 100 })
    .withMessage('Category name cannot exceed 100 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Category description is required'),
  body('icon')
    .optional()
    .trim()
];

module.exports = {
  createCategoryValidator
};
