const { body } = require('express-validator');

const createArticleValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Article title is required')
    .isLength({ min: 5, max: 255 }),
  body('category_id')
    .notEmpty()
    .withMessage('Category is required')
    .isInt(),
  body('excerpt')
    .trim()
    .notEmpty()
    .withMessage('Summary/excerpt is required'),
  body('content_markdown')
    .trim()
    .notEmpty()
    .withMessage('Article body content is required')
];

module.exports = {
  createArticleValidator
};
