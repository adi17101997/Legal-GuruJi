const legalRequestService = require('../services/legalRequest.service');
const { Lawyer, Client, User } = require('../models');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');

class LegalRequestController {
  async create(req, res, next) {
    try {
      let activeUser = req.user || null;

      if (!activeUser) {
        const email = String(req.body.contact_email || '').trim().toLowerCase();
        if (!email) {
          return errorResponse(res, 'Email address is required to submit a legal request.', 400);
        }
        activeUser = await User.findOne({ where: { email } });
        if (!activeUser) {
          activeUser = await User.create({
            full_name: req.body.contact_name || 'Citizen Visitor',
            email,
            phone: req.body.contact_phone || null,
            password_hash: `Guest#${Date.now()}Aa1`,
            role: 'CLIENT',
            status: 'ACTIVE',
          });
        }
      }

      // Find or create Client profile
      let client = await Client.findOne({ where: { user_id: activeUser.id } });
      if (!client) {
        client = await Client.create({
          user_id: activeUser.id,
          city: req.body.city || '',
          state: req.body.state || ''
        });
      }

      const request = await legalRequestService.createRequest(client.id, {
        ...req.body,
        contact_name: req.body.contact_name || activeUser.full_name,
        contact_email: req.body.contact_email || activeUser.email,
        contact_phone: req.body.contact_phone || activeUser.phone
      });

      req.user = activeUser;
      await logAudit(req, 'CREATE_LEGAL_REQUEST', 'LegalRequest', request.id, `Created request ${request.request_number}`);

      return successResponse(res, 'Your legal assistance request has been submitted.', request, 201);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const request = await legalRequestService.getRequestById(req.params.id);

      // Verify access rights
      if (req.user.role === 'CLIENT') {
        const client = await Client.findOne({ where: { user_id: req.user.id } });
        if (!client || request.client_id !== client.id) {
          return errorResponse(res, 'Unauthorized to view this legal request', 403);
        }
      } else if (req.user.role === 'LAWYER' || req.user.role === 'ADVOCATE') {
        const lawyer = await Lawyer.findOne({ where: { user_id: req.user.id } });
        if (!lawyer || (request.lawyer_id && request.lawyer_id !== lawyer.id)) {
          return errorResponse(res, 'Unauthorized to view this legal request', 403);
        }
      }

      return successResponse(res, 'Legal request retrieved', request);
    } catch (error) {
      next(error);
    }
  }

  async getMyRequests(req, res, next) {
    try {
      if (req.user.role === 'CLIENT') {
        const client = await Client.findOne({ where: { user_id: req.user.id } });
        if (!client) return successResponse(res, 'Requests', [], 200, { total: 0, page: 0, size: 10, limit: 10, totalPages: 0, hasNext: false, hasPrev: false });
        const result = await legalRequestService.getClientRequests(client.id, req.query);
        return successResponse(res, 'My legal requests', result.rows, 200, result.meta);
      } else if (req.user.role === 'LAWYER' || req.user.role === 'ADVOCATE') {
        const lawyer = await Lawyer.findOne({ where: { user_id: req.user.id } });
        if (!lawyer) return successResponse(res, 'Requests', [], 200, { total: 0, page: 0, size: 10, limit: 10, totalPages: 0, hasNext: false, hasPrev: false });
        const result = await legalRequestService.getLawyerRequests(lawyer.id, req.query);
        return successResponse(res, 'Assigned legal requests', result.rows, 200, result.meta);
      } else {
        const result = await legalRequestService.getAllRequests(req.query);
        return successResponse(res, 'All legal requests', result.rows, 200, result.meta);
      }
    } catch (error) {
      next(error);
    }
  }

  async assignLawyer(req, res, next) {
    try {
      const { lawyer_id, review_notes } = req.body;
      const request = await legalRequestService.assignLawyer(req.params.id, lawyer_id, review_notes);
      await logAudit(req, 'ASSIGN_LAWYER', 'LegalRequest', request.id, `Assigned to lawyer ID ${lawyer_id}`);
      return successResponse(res, 'Lawyer assigned successfully', request);
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { status, review_notes } = req.body;
      const request = await legalRequestService.updateStatus(req.params.id, status, review_notes);
      await logAudit(req, 'UPDATE_REQUEST_STATUS', 'LegalRequest', request.id, `Status changed to ${status}`);
      return successResponse(res, 'Request status updated', request);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LegalRequestController();
