const { body } = require('express-validator');

const updateLawyerProfileValidator = [
  body('bar_council_enrollment_number')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Enrollment number cannot be empty'),
  body('state_bar_council')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('State bar council cannot be empty'),
  body('experience_years')
    .optional()
    .isInt({ min: 0, max: 60 })
    .withMessage('Experience must be between 0 and 60 years'),
  body('consultation_fee')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Consultation fee must be a positive number'),
  body('city')
    .optional()
    .trim(),
  body('state')
    .optional()
    .trim(),
  body('bio')
    .optional()
    .trim()
];

const setAvailabilityValidator = [
  body('availabilities')
    .isArray()
    .withMessage('Availabilities must be an array of schedule slots'),
  body('availabilities.*.day_of_week')
    .isInt({ min: 0, max: 6 })
    .withMessage('Day of week must be between 0 (Sunday) and 6 (Saturday)'),
  body('availabilities.*.start_time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Start time must be in HH:MM format'),
  body('availabilities.*.end_time')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('End time must be in HH:MM format')
];

module.exports = {
  updateLawyerProfileValidator,
  setAvailabilityValidator
};
