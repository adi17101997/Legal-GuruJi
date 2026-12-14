const { LegalRequest, Client, User, Lawyer } = require('../models');
const { generateLegalRequestId } = require('../utils/idGenerator.util');
const notifyHelper = require('./legalRequest/legalRequestNotify.helper');
const queryHelper = require('./legalRequest/legalRequestQuery.helper');

class LegalRequestService {
  async createRequest(clientId, data) {
    let requestNumber = generateLegalRequestId();
    while (await LegalRequest.findOne({ where: { request_number: requestNumber } })) {
      requestNumber = generateLegalRequestId();
    }

    const targetLawyer = data.advocate_id
      ? await Lawyer.findByPk(data.advocate_id, { include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }] })
      : null;

    const legalRequest = await LegalRequest.create({
      request_number: requestNumber,
      client_id: clientId,
      legal_category_id: data.legal_category_id,
      advocate_id: targetLawyer ? targetLawyer.id : null,
      assigned_at: targetLawyer ? new Date() : null,
      title: data.title,
      description: data.description,
      incident_date: data.incident_date || null,
      state: data.state,
      city: data.city,
      has_fir: Boolean(data.has_fir),
      has_court_case: Boolean(data.has_court_case),
      has_legal_notice: Boolean(data.has_legal_notice),
      is_urgent: Boolean(data.is_urgent),
      contact_name: data.contact_name || null,
      contact_phone: data.contact_phone || null,
      contact_email: data.contact_email || null,
      status: targetLawyer ? 'LAWYER_ASSIGNED' : 'NEW',
    });

    const client = await Client.findByPk(clientId, {
      include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }],
    });
    await notifyHelper.notifyOnCreate({ legalRequest, requestNumber, data, targetLawyer, client });
    return this.getRequestById(legalRequest.id);
  }

  async assignLawyer(requestId, lawyerId, reviewNotes = '') {
    const request = await LegalRequest.findByPk(requestId, { include: [{ model: Client, as: 'client' }] });
    if (!request) {
      const error = new Error('Legal request not found');
      error.statusCode = 404;
      throw error;
    }
    const lawyer = await Lawyer.findByPk(lawyerId, { include: [{ model: User, as: 'user' }] });
    if (!lawyer) {
      const error = new Error('Lawyer not found');
      error.statusCode = 404;
      throw error;
    }

    request.advocate_id = lawyerId;
    request.status = 'LAWYER_ASSIGNED';
    request.assigned_at = new Date();
    if (reviewNotes) request.review_notes = reviewNotes;
    await request.save();

    await notifyHelper.notifyOnAssign(request, lawyer);
    return this.getRequestById(requestId);
  }

  async updateStatus(requestId, status, reviewNotes = '') {
    const request = await LegalRequest.findByPk(requestId, { include: [{ model: Client, as: 'client' }] });
    if (!request) {
      const error = new Error('Legal request not found');
      error.statusCode = 404;
      throw error;
    }

    request.status = status;
    if (reviewNotes) request.review_notes = reviewNotes;
    if (status === 'RESOLVED' || status === 'CLOSED') request.resolved_at = new Date();
    await request.save();

    await notifyHelper.notifyOnStatusChange(request, status);
    return this.getRequestById(requestId);
  }
}

Object.assign(LegalRequestService.prototype, queryHelper);

module.exports = new LegalRequestService();
