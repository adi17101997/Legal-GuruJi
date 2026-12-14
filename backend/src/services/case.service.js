const { Case, LegalRequest, Client, Lawyer, User, LegalCategory, CaseDocument, CaseNote, Notification } = require('../models');
const { generateCaseNumber } = require('../utils/idGenerator.util');
const { Op } = require('sequelize');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

class CaseService {
  async createCase({ legal_request_id, client_id, lawyer_id, legal_category_id, title, description, priority = 'MEDIUM', court_name, case_filing_number }) {
    let caseNumber = generateCaseNumber();
    let exists = await Case.findOne({ where: { case_number: caseNumber } });
    while (exists) {
      caseNumber = generateCaseNumber();
      exists = await Case.findOne({ where: { case_number: caseNumber } });
    }

    const newCase = await Case.create({
      case_number: caseNumber,
      legal_request_id: legal_request_id || null,
      client_id,
      advocate_id: lawyer_id,
      legal_category_id,
      title,
      description,
      priority,
      status: 'ACTIVE',
      court_name: court_name || null,
      case_filing_number: case_filing_number || null
    });

    if (legal_request_id) {
      const req = await LegalRequest.findByPk(legal_request_id);
      if (req) {
        req.status = 'IN_PROGRESS';
        await req.save();
      }
    }

    // Notify client
    const client = await Client.findByPk(client_id);
    if (client && client.user_id) {
      await Notification.create({
        user_id: client.user_id,
        title: 'New Legal Case Opened',
        message: `Case ${caseNumber} (${title}) has been formally initiated.`,
        type: 'CASE',
        link: `/app/cases/${newCase.id}`
      });
    }

    return await this.getCaseById(newCase.id);
  }

  async getCaseById(id, user = null) {
    const includeNotesWhere = {};
    if (user && user.role === 'CLIENT') {
      includeNotesWhere.is_internal = false; // Clients cannot see internal lawyer notes
    }

    const singleCase = await Case.findByPk(id, {
      include: [
        { model: LegalCategory, as: 'category' },
        {
          model: Client,
          as: 'client',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }]
        },
        {
          model: Lawyer,
          as: 'advocate',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }]
        },
        {
          model: CaseDocument,
          as: 'documents',
          include: [{ model: User, as: 'uploader', attributes: ['id', 'full_name', 'role'] }]
        },
        {
          model: CaseNote,
          as: 'notes',
          where: includeNotesWhere,
          required: false,
          include: [{ model: User, as: 'author', attributes: ['id', 'full_name', 'role'] }],
          order: [['created_at', 'DESC']]
        }
      ]
    });

    if (!singleCase) {
      const error = new Error('Case not found.');
      error.statusCode = 404;
      throw error;
    }
    return singleCase;
  }

  async getClientCases(clientId, query = {}) {
    const { status, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { client_id: clientId };
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { case_number: { [Op.like]: `%${search}%` } },
        { title: { [Op.like]: `%${search}%` } }
      ];
    }

    const result = await Case.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category' },
        {
          model: Lawyer,
          as: 'advocate',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'avatar_url'] }]
        }
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true
    });
    return { ...result, meta: buildPaginationMeta(result.count, page, size) };
  }

  async getLawyerCases(lawyerId, query = {}) {
    const { status, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { advocate_id: lawyerId };
    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { case_number: { [Op.like]: `%${search}%` } },
        { title: { [Op.like]: `%${search}%` } }
      ];
    }

    const result = await Case.findAndCountAll({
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

  async getAllCases(query = {}) {
    const { status, priority, category_id, search } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = {};
    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (category_id) where.legal_category_id = category_id;
    if (search) {
      where[Op.or] = [
        { case_number: { [Op.like]: `%${search}%` } },
        { title: { [Op.like]: `%${search}%` } }
      ];
    }

    const result = await Case.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category' },
        {
          model: Client,
          as: 'client',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }]
        },
        {
          model: Lawyer,
          as: 'advocate',
          include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }]
        }
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true
    });
    return { ...result, meta: buildPaginationMeta(result.count, page, size) };
  }

  async updateCaseStatus(caseId, status, { next_hearing_date, court_name } = {}) {
    const targetCase = await Case.findByPk(caseId, {
      include: [{ model: Client, as: 'client' }]
    });
    if (!targetCase) {
      const error = new Error('Case not found');
      error.statusCode = 404;
      throw error;
    }

    targetCase.status = status;
    if (next_hearing_date) targetCase.next_hearing_date = next_hearing_date;
    if (court_name) targetCase.court_name = court_name;
    if (status === 'RESOLVED' || status === 'CLOSED') {
      targetCase.resolved_at = new Date();
    }
    await targetCase.save();

    if (targetCase.client && targetCase.client.user_id) {
      await Notification.create({
        user_id: targetCase.client.user_id,
        title: `Case Status Update: ${status}`,
        message: `Case ${targetCase.case_number} status updated to ${status}.`,
        type: 'CASE',
        link: `/app/cases/${targetCase.id}`
      });
    }

    return await this.getCaseById(caseId);
  }

  async addNote(caseId, authorId, noteContent, isInternal = false) {
    const note = await CaseNote.create({
      case_id: caseId,
      author_id: authorId,
      note_content: noteContent,
      is_internal: Boolean(isInternal)
    });

    return await CaseNote.findByPk(note.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'full_name', 'role'] }]
    });
  }
}

module.exports = new CaseService();
