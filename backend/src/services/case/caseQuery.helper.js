const { Op } = require('sequelize');
const { Case, Client, Lawyer, User, LegalCategory, CaseDocument, CaseNote } = require('../../models');
const { parsePagination, buildPaginationMeta } = require('../../utils/pagination.util');

const searchWhere = (base, query) => {
  const where = { ...base };
  if (query.status) where.status = query.status;
  if (query.priority) where.priority = query.priority;
  if (query.category_id) where.legal_category_id = query.category_id;
  if (query.search) {
    where[Op.or] = [{ case_number: { [Op.like]: `%${query.search}%` } }, { title: { [Op.like]: `%${query.search}%` } }];
  }
  return where;
};

async function getCaseById(id, user = null) {
  const includeNotesWhere = user && user.role === 'CLIENT' ? { is_internal: false } : {};
  const singleCase = await Case.findByPk(id, {
    include: [
      { model: LegalCategory, as: 'category' },
      { model: Client, as: 'client', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }] },
      { model: Lawyer, as: 'advocate', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }] },
      { model: CaseDocument, as: 'documents', include: [{ model: User, as: 'uploader', attributes: ['id', 'full_name', 'role'] }] },
      { model: CaseNote, as: 'notes', where: includeNotesWhere, required: false, include: [{ model: User, as: 'author', attributes: ['id', 'full_name', 'role'] }], order: [['created_at', 'DESC']] },
    ],
  });
  if (!singleCase) {
    const error = new Error('Case not found.');
    error.statusCode = 404;
    throw error;
  }
  return singleCase;
}

async function listCases(whereBase, query, includes) {
  const { page, size, limit, offset } = parsePagination(query, 10);
  const result = await Case.findAndCountAll({
    where: searchWhere(whereBase, query),
    include: [{ model: LegalCategory, as: 'category' }, ...includes],
    order: [['created_at', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });
  return { ...result, meta: buildPaginationMeta(result.count, page, size) };
}

const getClientCases = (clientId, query = {}) =>
  listCases({ client_id: clientId }, query, [
    { model: Lawyer, as: 'advocate', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'avatar_url'] }] },
  ]);

const getLawyerCases = (lawyerId, query = {}) =>
  listCases({ advocate_id: lawyerId }, query, [
    { model: Client, as: 'client', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }] },
  ]);

const getAllCases = (query = {}) =>
  listCases({}, query, [
    { model: Client, as: 'client', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }] },
    { model: Lawyer, as: 'advocate', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }] },
  ]);

module.exports = { getCaseById, getClientCases, getLawyerCases, getAllCases };
