const appointmentService = require('../services/appointment.service');
const { Appointment, Lawyer, Client, User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');

class AppointmentController {
  async book(req, res, next) {
    try {
      let client = await Client.findOne({ where: { user_id: req.user.id } });
      if (!client) {
        client = await Client.create({ user_id: req.user.id });
      }

      const appointment = await appointmentService.bookAppointment({
        ...req.body,
        client_id: client.id
      });

      await logAudit(req, 'BOOK_APPOINTMENT', 'Appointment', appointment.id, `Consultation booked (${appointment.appointment_number})`);

      return successResponse(res, 'Appointment confirmed successfully', appointment, 201);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const appointment = await appointmentService.getAppointmentById(req.params.id);
      return successResponse(res, 'Appointment details', appointment);
    } catch (error) {
      next(error);
    }
  }

  async getMyAppointments(req, res, next) {
    try {
      if (req.user.role === 'CLIENT') {
        const client = await Client.findOne({ where: { user_id: req.user.id } });
        if (!client) return successResponse(res, 'Appointments', [], 200, { total: 0 });
        const result = await appointmentService.getClientAppointments(client.id, req.query);
        return successResponse(res, 'Client appointments', result.rows, 200, { total: result.count });
      } else if (req.user.role === 'LAWYER' || req.user.role === 'ADVOCATE') {
        const lawyer = await Lawyer.findOne({ where: { user_id: req.user.id } });
        if (!lawyer) return successResponse(res, 'Appointments', [], 200, { total: 0 });
        const result = await appointmentService.getLawyerAppointments(lawyer.id, req.query);
        return successResponse(res, 'Lawyer appointments', result.rows, 200, { total: result.count });
      } else {
        const result = await Appointment.findAndCountAll({
          include: [
            { model: Lawyer, as: 'advocate', include: [{ model: User, as: 'user' }] },
            { model: Client, as: 'client', include: [{ model: User, as: 'user' }] }
          ],
          order: [['appointment_date', 'DESC']]
        });
        return successResponse(res, 'All appointments', result.rows, 200, { total: result.count });
      }
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { status, cancellation_reason, meeting_link } = req.body;
      const appointment = await appointmentService.updateStatus(req.params.id, status, { cancellation_reason, meeting_link });
      await logAudit(req, 'UPDATE_APPOINTMENT_STATUS', 'Appointment', appointment.id, `Status changed to ${status}`);
      return successResponse(res, 'Appointment status updated', appointment);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AppointmentController();
