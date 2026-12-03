const { body } = require('express-validator');
const { verifyCaptcha } = require('../utils/captcha.util');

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
    .withMessage('Role must be CLIENT, LAWYER, or ADVOCATE'),

  // Conditional validation when registering as an ADVOCATE / LAWYER
  body('bar_council_enrollment_no')
    .if((_, { req }) => ['ADVOCATE', 'LAWYER'].includes(req.body.role))
    .custom((val, { req }) => {
      const enrollment = String(val || req.body.bar_council_enrollment_number || '').trim();
      if (!enrollment) {
        throw new Error('Bar Council enrollment number is required for advocates.');
      }
      return true;
    }),
  body('state_bar_council')
    .if((_, { req }) => ['ADVOCATE', 'LAWYER'].includes(req.body.role))
    .trim()
    .notEmpty()
    .withMessage('State Bar Council is required for advocates.'),
  body('practice_areas')
    .if((_, { req }) => ['ADVOCATE', 'LAWYER'].includes(req.body.role))
    .custom((val) => {
      if (Array.isArray(val) && val.length > 0) return true;
      if (typeof val === 'string' && val.trim().length > 0) return true;
      throw new Error('At least one practice area is required for advocates.');
    }),
  body('city')
    .if((_, { req }) => ['ADVOCATE', 'LAWYER'].includes(req.body.role))
    .trim()
    .notEmpty()
    .withMessage('City is required for advocates.'),
  body('state')
    .if((_, { req }) => ['ADVOCATE', 'LAWYER'].includes(req.body.role))
    .trim()
    .notEmpty()
    .withMessage('State is required for advocates.'),
  body('bci_rule_36_accepted')
    .optional()
    .isBoolean()
    .withMessage('BCI Rule 36 acceptance must be a boolean.'),
  body('captcha_id')
    .trim()
    .notEmpty()
    .withMessage('CAPTCHA challenge is required. Please refresh CAPTCHA.'),
  body('captcha_text')
    .trim()
    .notEmpty()
    .withMessage('Please enter the CAPTCHA code.')
    .custom((value, { req }) => {
      if (!verifyCaptcha(req.body.captcha_id, value)) {
        throw new Error('Invalid or expired CAPTCHA code. Please try again.');
      }
      return true;
    }),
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
