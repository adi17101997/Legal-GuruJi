const { Case, LegalRequest, Client, User, CaseNote, Notification } = require('../models');
const { generateCaseNumber } = require('../utils/idGenerator.util');
const queryHelper = require('./case/caseQuery.helper');

class CaseService {
  async createCase({ legal_request_id, client_id, lawyer_id, legal_category_id, title, description, priority = 'MEDIUM', court_name, case_filing_number }) {
    let caseNumber = generateCaseNumber();
    while (await Case.findOne({ where: { case_number: caseNumber } })) {
      caseNumber = generateCaseNumber();
    }

    const newCase = await Case.create({
      case_number: caseNumber, legal_request_id: legal_request_id || null,
      client_id, advocate_id: lawyer_id, legal_category_id, title, description,
      priority, status: 'ACTIVE', court_name: court_name || null, case_filing_number: case_filing_number || null,
    });

    if (legal_request_id) {
      const req = await LegalRequest.findByPk(legal_request_id);
      if (req) {
        req.status = 'IN_PROGRESS';
        await req.save();
      }
    }

    const client = await Client.findByPk(client_id);
    if (client && client.user_id) {
      await Notification.create({
        user_id: client.user_id, title: 'New Legal Case Opened',
        message: `Case ${caseNumber} (${title}) has been formally initiated.`,
        type: 'CASE', link: `/app/cases/${newCase.id}`,
      });
    }
    return this.getCaseById(newCase.id);
  }

  async updateCaseStatus(caseId, status, { next_hearing_date, court_name } = {}) {
    const targetCase = await Case.findByPk(caseId, { include: [{ model: Client, as: 'client' }] });
    if (!targetCase) {
      const error = new Error('Case not found');
      error.statusCode = 404;
      throw error;
    }

    targetCase.status = status;
    if (next_hearing_date) targetCase.next_hearing_date = next_hearing_date;
    if (court_name) targetCase.court_name = court_name;
    if (status === 'RESOLVED' || status === 'CLOSED') targetCase.resolved_at = new Date();
    await targetCase.save();

    if (targetCase.client && targetCase.client.user_id) {
      await Notification.create({
        user_id: targetCase.client.user_id, title: `Case Status Update: ${status}`,
        message: `Case ${targetCase.case_number} status updated to ${status}.`,
        type: 'CASE', link: `/app/cases/${targetCase.id}`,
      });
    }
    return this.getCaseById(caseId);
  }

  async addNote(caseId, authorId, noteContent, isInternal = false) {
    const note = await CaseNote.create({ case_id: caseId, author_id: authorId, note_content: noteContent, is_internal: Boolean(isInternal) });
    return CaseNote.findByPk(note.id, { include: [{ model: User, as: 'author', attributes: ['id', 'full_name', 'role'] }] });
  }
}

Object.assign(CaseService.prototype, queryHelper);

module.exports = new CaseService();
