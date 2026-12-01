const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointment.controller');
const { createAppointmentValidator, updateAppointmentStatusValidator } = require('../validators/appointment.validator');
const { validate } = require('../middleware/validate.middleware');
const { authenticate } = require('../middleware/auth.middleware');

/**
 * @openapi
 * /appointments:
 *   post:
 *     summary: Book a legal consultation with an associated lawyer
 *     tags: [Appointments]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       201:
 *         description: Appointment booked
 *       409:
 *         description: Slot already booked (Double booking prevention)
 */
router.post('/', authenticate, createAppointmentValidator, validate, appointmentController.book);

/**
 * @openapi
 * /appointments:
 *   get:
 *     summary: List consultations for current user
 *     tags: [Appointments]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Appointments list
 */
router.get('/', authenticate, appointmentController.getMyAppointments);

/**
 * @openapi
 * /appointments/{id}:
 *   get:
 *     summary: Get consultation details & video room link
 *     tags: [Appointments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Appointment details
 */
router.get('/:id', authenticate, appointmentController.getById);

/**
 * @openapi
 * /appointments/{id}/status:
 *   patch:
 *     summary: Update appointment status (CONFIRMED, COMPLETED, CANCELLED, etc.)
 *     tags: [Appointments]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Status updated
 */
router.patch('/:id/status', authenticate, updateAppointmentStatusValidator, validate, appointmentController.updateStatus);

module.exports = router;
