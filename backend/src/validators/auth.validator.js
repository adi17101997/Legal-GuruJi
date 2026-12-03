const { body } = require('express-validator');

const registerValidator = [
  body('full_name')
    .trim()
    .notEmpty()
    .withMessage('Full name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|org|net|edu|gov|co\.in|org\.in|ac\.in|gov\.in|nic\.in|io|co|us|uk|info|biz|me|ai|dev|tech|law)$/i)
    .withMessage('Please provide an email with a valid domain (e.g. .com, .in, .org)')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('phone')
    .optional()
    .trim()
    .matches(/^(\d{10}|[0-9+ -]{10,20})$/)
    .withMessage('Please provide a valid 10-digit mobile number'),
  body('role')
    .optional()
    .isIn(['CLIENT', 'LAWYER', 'ADVOCATE'])
    .withMessage('Role must be CLIENT, LAWYER, or ADVOCATE')
];

const loginValidator = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|org|net|edu|gov|co\.in|org\.in|ac\.in|gov\.in|nic\.in|io|co|us|uk|info|biz|me|ai|dev|tech|law)$/i)
    .withMessage('Please provide an email with a valid domain (e.g. .com, .in, .org)')
    .normalizeEmail(),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

const updateProfileValidator = [
  body('full_name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters'),
  body('phone')
    .optional()
    .trim()
];

module.exports = {
  registerValidator,
  loginValidator,
  updateProfileValidator
};
