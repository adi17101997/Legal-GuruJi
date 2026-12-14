const caseService = require('../services/case.service');
const { Lawyer, Client } = require('../models');
const { successResponse, errorResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');

class CaseController {
  async create(req, res, next) {
    try {
      let lawyerId = req.body.lawyer_id;
      if (req.user.role === 'LAWYER') {
        const lawyer = await Lawyer.findOne({ where: { user_id: req.user.id } });
        if (lawyer) lawyerId = lawyer.id;
      }

      if (!lawyerId) {
        return errorResponse(res, 'Lawyer assignment is required for creating a case', 400);
      }

      const newCase = await caseService.createCase({
        ...req.body,
        lawyer_id: lawyerId
      });

      await logAudit(req, 'CREATE_CASE', 'Case', newCase.id, `Created case ${newCase.case_number}`);

      return successResponse(res, 'Case created successfully', newCase, 201);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const singleCase = await caseService.getCaseById(req.params.id, req.user);

      // Authorization verification
      if (req.user.role === 'CLIENT') {
        const client = await Client.findOne({ where: { user_id: req.user.id } });
        if (!client || singleCase.client_id !== client.id) {
          return errorResponse(res, 'Unauthorized to view this case', 403);
        }
      } else if (req.user.role === 'LAWYER' || req.user.role === 'ADVOCATE') {
        const lawyer = await Lawyer.findOne({ where: { user_id: req.user.id } });
        if (!lawyer || singleCase.lawyer_id !== lawyer.id) {
          return errorResponse(res, 'Unauthorized to view this case', 403);
        }
      }

      return successResponse(res, 'Case details', singleCase);
    } catch (error) {
      next(error);
    }
  }

  async getMyCases(req, res, next) {
    try {
      if (req.user.role === 'CLIENT') {
        const client = await Client.findOne({ where: { user_id: req.user.id } });
        if (!client) return successResponse(res, 'Cases', [], 200, { total: 0, page: 0, size: 10, limit: 10, totalPages: 0, hasNext: false, hasPrev: false });
        const result = await caseService.getClientCases(client.id, req.query);
        return successResponse(res, 'Client cases', result.rows, 200, result.meta);
      } else if (req.user.role === 'LAWYER' || req.user.role === 'ADVOCATE') {
        const lawyer = await Lawyer.findOne({ where: { user_id: req.user.id } });
        if (!lawyer) return successResponse(res, 'Cases', [], 200, { total: 0, page: 0, size: 10, limit: 10, totalPages: 0, hasNext: false, hasPrev: false });
        const result = await caseService.getLawyerCases(lawyer.id, req.query);
        return successResponse(res, 'Lawyer cases', result.rows, 200, result.meta);
      } else {
        const result = await caseService.getAllCases(req.query);
        return successResponse(res, 'All cases', result.rows, 200, result.meta);
      }
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { status, next_hearing_date, court_name } = req.body;
      const updatedCase = await caseService.updateCaseStatus(req.params.id, status, { next_hearing_date, court_name });
      await logAudit(req, 'UPDATE_CASE_STATUS', 'Case', updatedCase.id, `Case status updated to ${status}`);
      return successResponse(res, 'Case status updated', updatedCase);
    } catch (error) {
      next(error);
    }
  }

  async addNote(req, res, next) {
    try {
      const { note_content, is_internal } = req.body;
      const note = await caseService.addNote(req.params.id, req.user.id, note_content, is_internal);
      await logAudit(req, 'ADD_CASE_NOTE', 'CaseNote', note.id, `Added note to case ID ${req.params.id}`);
      return successResponse(res, 'Case note added', note, 201);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new CaseController();
