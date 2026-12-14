const { Op } = require('sequelize');
const { Appointment, Lawyer, Client, User, Case, LegalRequest, Notification } = require('../models');
const { generateAppointmentNumber } = require('../utils/idGenerator.util');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

const USER_ATTRS = ['id', 'full_name', 'email', 'avatar_url', 'phone'];
const LAWYER_INC = { model: Lawyer, as: 'advocate', include: [{ model: User, as: 'user', attributes: USER_ATTRS }] };
const CLIENT_INC = { model: Client, as: 'client', include: [{ model: User, as: 'user', attributes: USER_ATTRS }] };
const CASE_INC = { model: Case, as: 'case', attributes: ['id', 'case_number', 'title'] };

class AppointmentService {
  async bookAppointment({ client_id, lawyer_id, case_id, legal_request_id, appointment_date, start_time, end_time, consultation_type = 'ONLINE_VIDEO', notes }) {
    const lawyer = await Lawyer.findByPk(lawyer_id, { include: [{ model: User, as: 'user' }] });
    if (!lawyer) {
      const error = new Error('Selected lawyer does not exist');
      error.statusCode = 404;
      throw error;
    }

    const conflict = await Appointment.findOne({
      where: {
        advocate_id: lawyer_id,
        appointment_date,
        status: { [Op.notIn]: ['CANCELLED'] },
        [Op.or]: [
          { start_time: { [Op.lte]: start_time }, end_time: { [Op.gt]: start_time } },
          { start_time: { [Op.lt]: end_time }, end_time: { [Op.gte]: end_time } },
          { start_time: { [Op.gte]: start_time }, end_time: { [Op.lte]: end_time } },
        ],
      },
    });
    if (conflict) {
      const error = new Error('Lawyer is already booked for this time slot. Please choose another time slot.');
      error.statusCode = 409;
      throw error;
    }

    let appointmentNumber = generateAppointmentNumber();
    while (await Appointment.findOne({ where: { appointment_number: appointmentNumber } })) {
      appointmentNumber = generateAppointmentNumber();
    }

    const meetingLink = consultation_type === 'ONLINE_VIDEO' ? `https://meet.legalguruji.in/room-${appointmentNumber.toLowerCase()}` : null;
    const appointment = await Appointment.create({
      appointment_number: appointmentNumber, client_id, advocate_id: lawyer_id,
      case_id: case_id || null, legal_request_id: legal_request_id || null,
      appointment_date, start_time, end_time, consultation_type,
      status: 'CONFIRMED', meeting_link: meetingLink, notes: notes || null,
    });

    if (lawyer.user_id) {
      await Notification.create({
        user_id: lawyer.user_id, title: 'New Consultation Booked',
        message: `A new consultation (${appointmentNumber}) is booked for ${appointment_date} at ${start_time}.`,
        type: 'APPOINTMENT', link: '/lawyer/appointments',
      });
    }
    return this.getAppointmentById(appointment.id);
  }

  async getAppointmentById(id) {
    const appointment = await Appointment.findByPk(id, {
      include: [LAWYER_INC, CLIENT_INC, CASE_INC, { model: LegalRequest, as: 'legalRequest', attributes: ['id', 'request_number', 'title'] }],
    });
    if (!appointment) {
      const error = new Error('Appointment not found');
      error.statusCode = 404;
      throw error;
    }
    return appointment;
  }

  async listAppointments(where, query, primaryInclude) {
    const { page, size, limit, offset } = parsePagination(query, 10);
    const result = await Appointment.findAndCountAll({
      where,
      include: [primaryInclude, CASE_INC],
      order: [['appointment_date', 'DESC'], ['start_time', 'ASC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });
    return { ...result, meta: buildPaginationMeta(result.count, page, size) };
  }

  getClientAppointments(clientId, query = {}) {
    const where = { client_id: clientId, ...(query.status ? { status: query.status } : {}) };
    return this.listAppointments(where, query, LAWYER_INC);
  }

  getLawyerAppointments(lawyerId, query = {}) {
    const where = { advocate_id: lawyerId };
    if (query.status) where.status = query.status;
    if (query.date) where.appointment_date = query.date;
    return this.listAppointments(where, query, CLIENT_INC);
  }

  async updateStatus(id, status, { cancellation_reason, meeting_link } = {}) {
    const appointment = await Appointment.findByPk(id, { include: [{ model: Client, as: 'client' }, { model: Lawyer, as: 'advocate' }] });
    if (!appointment) {
      const error = new Error('Appointment not found');
      error.statusCode = 404;
      throw error;
    }
    appointment.status = status;
    if (cancellation_reason) appointment.cancellation_reason = cancellation_reason;
    if (meeting_link) appointment.meeting_link = meeting_link;
    await appointment.save();

    if (appointment.client && appointment.client.user_id) {
      await Notification.create({
        user_id: appointment.client.user_id, title: `Appointment ${status}`,
        message: `Your consultation ${appointment.appointment_number} on ${appointment.appointment_date} is marked as ${status}.`,
        type: 'APPOINTMENT', link: '/app/appointments',
      });
    }
    return this.getAppointmentById(id);
  }
}

module.exports = new AppointmentService();
