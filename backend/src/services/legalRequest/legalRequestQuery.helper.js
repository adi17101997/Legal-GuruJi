const { Op } = require('sequelize');
const { LegalRequest, LegalCategory, Client, User, Lawyer, CaseDocument } = require('../../models');
const { parsePagination, buildPaginationMeta } = require('../../utils/pagination.util');

async function getRequestById(id) {
  const request = await LegalRequest.findByPk(id, {
    include: [
      { model: LegalCategory, as: 'category' },
      { model: Client, as: 'client', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }] },
      { model: Lawyer, as: 'assignedAdvocate', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }] },
      { model: CaseDocument, as: 'documents', include: [{ model: User, as: 'uploader', attributes: ['id', 'full_name', 'role'] }] },
    ],
  });
  if (!request) {
    const error = new Error('Legal request not found.');
    error.statusCode = 404;
    throw error;
  }
  return request;
}

async function getClientRequests(clientId, query = {}) {
  const { status, search } = query;
  const { page, size, limit, offset } = parsePagination(query, 10);
  const where = { client_id: clientId };
  if (status) where.status = status;
  if (search) where[Op.or] = [{ request_number: { [Op.like]: `%${search}%` } }, { title: { [Op.like]: `%${search}%` } }];

  const result = await LegalRequest.findAndCountAll({
    where,
    include: [
      { model: LegalCategory, as: 'category' },
      { model: Lawyer, as: 'assignedAdvocate', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'avatar_url'] }] },
    ],
    order: [['created_at', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });
  return { ...result, meta: buildPaginationMeta(result.count, page, size) };
}

async function getLawyerRequests(lawyerId, query = {}) {
  const { status, search } = query;
  const { page, size, limit, offset } = parsePagination(query, 10);
  const where = { advocate_id: lawyerId };
  if (status) where.status = status;
  if (search) where[Op.or] = [{ request_number: { [Op.like]: `%${search}%` } }, { title: { [Op.like]: `%${search}%` } }];

  const result = await LegalRequest.findAndCountAll({
    where,
    include: [
      { model: LegalCategory, as: 'category' },
      { model: Client, as: 'client', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }] },
    ],
    order: [['created_at', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });
  return { ...result, meta: buildPaginationMeta(result.count, page, size) };
}

async function getAllRequests(query = {}) {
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
      { city: { [Op.like]: `%${search}%` } },
    ];
  }

  const result = await LegalRequest.findAndCountAll({
    where,
    include: [
      { model: LegalCategory, as: 'category' },
      { model: Client, as: 'client', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone'] }] },
      { model: Lawyer, as: 'assignedAdvocate', include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email'] }] },
    ],
    order: [['created_at', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });
  return { ...result, meta: buildPaginationMeta(result.count, page, size) };
}

module.exports = { getRequestById, getClientRequests, getLawyerRequests, getAllRequests };
