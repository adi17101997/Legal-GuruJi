const { LegalRequest, LegalCategory, Client, User, Lawyer, Availability, CaseDocument, Notification } = require('../models');
const { generateLegalRequestId } = require('../utils/idGenerator.util');
const { sendEmail } = require('../utils/email.util');
const { Op } = require('sequelize');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

class LegalRequestService {
  async createRequest(clientId, data) {
    let requestNumber = generateLegalRequestId();
    
    // Ensure uniqueness
    let exists = await LegalRequest.findOne({ where: { request_number: requestNumber } });
    while (exists) {
      requestNumber = generateLegalRequestId();
      exists = await LegalRequest.findOne({ where: { request_number: requestNumber } });
    }

    let targetLawyer = null;
    if (data.advocate_id) {
      targetLawyer = await Lawyer.findByPk(data.advocate_id, {
        include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }],
      });
    }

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
      status: targetLawyer ? 'LAWYER_ASSIGNED' : 'NEW'
    });

    // Notify target lawyer immediately if user contacted a specific lawyer
    if (targetLawyer && targetLawyer.user_id) {
      await Notification.create({
        user_id: targetLawyer.user_id,
        title: `New Client Request (${requestNumber})`,
        message: `${data.contact_name || 'A client'} sent you a legal assistance request: "${data.title}".`,
        type: 'REQUEST',
        link: '/advocate/requests',
      });
    }

    // Create confirmation notification for client
    const client = await Client.findByPk(clientId, {
      include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }],
    });
    if (client) {
      await Notification.create({
        user_id: client.user_id,
        title: 'Legal Request Submitted',
        message: `Your request (${requestNumber}) has been received and sent to our admin team.`,
        type: 'REQUEST',
        link: `/app/legal-requests/${legalRequest.id}`
      });
    }

    // Notify all Admin / Owner accounts so the issue appears in Admin workspace immediately
    const admins = await User.findAll({
      where: { role: { [Op.in]: ['ADMIN', 'OWNER'] }, status: 'ACTIVE' },
      attributes: ['id'],
    });
    for (const admin of admins) {
      await Notification.create({
        user_id: admin.id,
        title: `New Legal Assistance Request (${requestNumber})`,
        message: `${data.contact_name || client?.user?.full_name || 'A citizen'} submitted "${data.title}" (${data.city}, ${data.state}).`,
        type: 'REQUEST',
        link: '/admin/legal-requests',
      });
    }

    // Send confirmation email to the user's email address
    const recipientEmail = data.contact_email || client?.user?.email;
    const recipientName = data.contact_name || client?.user?.full_name || 'User';
    if (recipientEmail) {
      await sendEmail({
        to: recipientEmail,
        subject: `LegalGuruji — Your Issue Has Been Saved & Sent to Admin (${requestNumber})`,
        text: `Dear ${recipientName},\n\nYour issue ("${data.title}") has been successfully saved and sent to our admin. Our team will contact you soon.\n\nTracking Reference: ${requestNumber}\nJurisdiction: ${data.city}, ${data.state}\n\nRegards,\nLegalGuruji Support Team`,
        html: `<p>Dear <strong>${recipientName}</strong>,</p><p>Your issue (<strong>${data.title}</strong>) has been successfully saved and sent to our admin. Our team will contact you soon.</p><p><strong>Tracking Reference:</strong> ${requestNumber}<br/><strong>Jurisdiction:</strong> ${data.city}, ${data.state}</p><p>Regards,<br/>LegalGuruji Support Team</p>`,
      });
    }

    return await this.getRequestById(legalRequest.id);
  }

  async getRequestById(id) {
    const request = await LegalRequest.findByPk(id, {
      include: [
        { model: LegalCategory, as: 'category' },
        {
          model: Client,
          as: 'client',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }]
        },
        {
          model: Lawyer,
          as: 'assignedAdvocate',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }]
        },
        {
          model: CaseDocument,
          as: 'documents',
          include: [{ model: User, as: 'uploader', attributes: ['id', 'full_name', 'role'] }]
        }
      ]
    });

    if (!request) {
      const error = new Error('Legal request not found.');
      error.statusCode = 404;
      throw error;
    }
    return request;
  }

  async getClientRequests(clientId, query = {}) {
    const { status, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { client_id: clientId };
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { request_number: { [Op.like]: `%${search}%` } },
        { title: { [Op.like]: `%${search}%` } }
      ];
    }

    const result = await LegalRequest.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category' },
        {
          model: Lawyer,
          as: 'assignedAdvocate',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'avatar_url'] }]
        }
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true
    });
    return { ...result, meta: buildPaginationMeta(result.count, page, size) };
  }

  async getLawyerRequests(lawyerId, query = {}) {
    const { status, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { advocate_id: lawyerId };
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { request_number: { [Op.like]: `%${search}%` } },
        { title: { [Op.like]: `%${search}%` } }
      ];
    }

    const result = await LegalRequest.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category' },
        {
          model: Client,
          as: 'client',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }]
        }
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true
    });
    return { ...result, meta: buildPaginationMeta(result.count, page, size) };
  }

  async getAllRequests(query = {}) {
    const { status, category_id, is_urgent, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = {};
    if (status) where.status = status;
    if (category_id) where.legal_category_id = category_id;
    if (is_urgent !== undefined) where.is_urgent = is_urgent === 'true' || is_urgent === true;
    if (search) {
      where[Op.or] = [
        { request_number: { [Op.like]: `%${search}%` } },
        { title: { [Op.like]: `%${search}%` } },
        { city: { [Op.like]: `%${search}%` } }
      ];
    }

    const result = await LegalRequest.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category' },
        {
          model: Client,
          as: 'client',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone'] }]
        },
        {
          model: Lawyer,
          as: 'assignedAdvocate',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }]
        }
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true
    });
    return { ...result, meta: buildPaginationMeta(result.count, page, size) };
  }

  async assignLawyer(requestId, lawyerId, reviewNotes = '') {
    const request = await LegalRequest.findByPk(requestId, {
      include: [{ model: Client, as: 'client' }]
    });
    if (!request) {
      const error = new Error('Legal request not found');
      error.statusCode = 404;
      throw error;
    }

    const lawyer = await Lawyer.findByPk(lawyerId, {
      include: [{ model: User, as: 'user' }]
    });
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

    // Notify client
    if (request.client && request.client.user_id) {
      await Notification.create({
        user_id: request.client.user_id,
        title: 'Lawyer Assigned to Your Request',
        message: `Advocate ${lawyer.user ? lawyer.user.full_name : ''} has been assigned to your legal request ${request.request_number}.`,
        type: 'REQUEST',
        link: `/app/legal-requests/${request.id}`
      });
    }

    // Notify lawyer
    if (lawyer.user_id) {
      await Notification.create({
        user_id: lawyer.user_id,
        title: 'New Legal Request Assigned',
        message: `You have been assigned to legal request ${request.request_number} (${request.title}).`,
        type: 'REQUEST',
        link: `/lawyer/requests`
      });
    }

    return await this.getRequestById(requestId);
  }

  async updateStatus(requestId, status, reviewNotes = '') {
    const request = await LegalRequest.findByPk(requestId, {
      include: [{ model: Client, as: 'client' }]
    });
    if (!request) {
      const error = new Error('Legal request not found');
      error.statusCode = 404;
      throw error;
    }

    request.status = status;
    if (reviewNotes) request.review_notes = reviewNotes;
    if (status === 'RESOLVED' || status === 'CLOSED') {
      request.resolved_at = new Date();
    }
    await request.save();

    if (request.client && request.client.user_id) {
      await Notification.create({
        user_id: request.client.user_id,
        title: `Request Status Updated: ${status}`,
        message: `Your legal request ${request.request_number} is now marked as ${status.replace(/_/g, ' ')}.`,
        type: 'REQUEST',
        link: `/app/legal-requests/${request.id}`
      });
    }

    return await this.getRequestById(requestId);
  }
}

module.exports = new LegalRequestService();
