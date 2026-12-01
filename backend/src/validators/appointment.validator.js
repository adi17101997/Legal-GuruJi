const { body } = require('express-validator');

const createAppointmentValidator = [
  body('lawyer_id')
    .notEmpty()
    .withMessage('Lawyer ID is required')
    .isInt(),
  body('appointment_date')
    .notEmpty()
    .withMessage('Appointment date is required')
    .isISO8601()
    .withMessage('Must be a valid date (YYYY-MM-DD)'),
  body('start_time')
    .notEmpty()
    .withMessage('Start time is required')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Start time must be in HH:MM format'),
  body('end_time')
    .notEmpty()
    .withMessage('End time is required')
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('End time must be in HH:MM format'),
  body('consultation_type')
    .optional()
    .isIn(['ONLINE_VIDEO', 'PHONE', 'IN_PERSON'])
];

const updateAppointmentStatusValidator = [
  body('status')
    .notEmpty()
    .isIn(['REQUESTED', 'CONFIRMED', 'RESCHEDULED', 'COMPLETED', 'CANCELLED'])
    .withMessage('Invalid appointment status')
];

module.exports = {
  createAppointmentValidator,
  updateAppointmentStatusValidator
};
