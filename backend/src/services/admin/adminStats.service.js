const { Op } = require('sequelize');
const { parsePagination, buildPaginationMeta } = require('../../utils/pagination.util');
const {
  User,
  Advocate,
  AdvocateVerification,
  Law,
  Section,
  LegalArticle,
  LegalCategory,
  LegalRequest,
  Case,
  Appointment,
  AuditLog,
  ChatSearchLog,
  Course,
  Module,
  UserProgress,
} = require('../../models');
const { logAdminAction } = require('./adminAudit.helper');

const getDashboardStats = async () => {
  const [
    totalUsers, totalClients, totalAdvocates, verifiedAdvocates, pendingVerifications,
    totalCourses, totalLaws, totalSections, totalArticles, totalCategories,
    totalRequests, pendingRequests, activeCases, totalAppointments,
  ] = await Promise.all([
    User.count(),
    User.count({ where: { role: { [Op.in]: ['CLIENT', 'STUDENT'] } } }),
    Advocate.count(),
    Advocate.count({ where: { verification_status: 'VERIFIED' } }),
    AdvocateVerification.count({ where: { status: 'PENDING' } }),
    Course.count(),
    Law.count({ where: { is_active: true } }),
    Section.count(),
    LegalArticle.count({ where: { status: 'PUBLISHED' } }),
    LegalCategory.count({ where: { is_active: true } }),
    LegalRequest.count(),
    LegalRequest.count({ where: { status: { [Op.in]: ['NEW', 'UNDER_REVIEW'] } } }),
    Case.count({ where: { status: 'ACTIVE' } }),
    Appointment.count(),
  ]);

  return {
    users: { total: totalUsers, clients: totalClients, advocates: totalAdvocates },
    advocates: { total: totalAdvocates, verified: verifiedAdvocates, pending_verification: pendingVerifications },
    courses: { total: totalCourses },
    statutoryKnowledge: { laws: totalLaws, sections: totalSections, articles: totalArticles, categories: totalCategories },
    legalAssistance: { total_requests: totalRequests, pending_requests: pendingRequests, active_cases: activeCases, appointments: totalAppointments },
  };
};

const updateCourse = async (courseId, data, adminId) => {
  const course = await Course.findByPk(courseId);
  if (!course) throw new Error('Course not found.');

  ['title', 'description', 'difficulty', 'thumbnail_url', 'status'].forEach((f) => {
    if (data[f]) course[f] = data[f];
  });
  if (data.legal_category_id || data.category_id) course.category_id = data.legal_category_id || data.category_id;
  if (data.estimated_duration_minutes) course.estimated_duration_minutes = Number(data.estimated_duration_minutes);
  if (data.is_featured !== undefined) course.is_featured = Boolean(data.is_featured);

  await course.save();
  await logAdminAction('ADMIN_UPDATE_COURSE', adminId, 'Course', courseId, `Updated course #${courseId} (${course.title}) in database`);
  return course;
};

const deleteCourse = async (courseId, adminId) => {
  const course = await Course.findByPk(courseId);
  if (!course) throw new Error('Course not found.');
  await Module.destroy({ where: { course_id: courseId } });
  await UserProgress.destroy({ where: { course_id: courseId } });
  await course.destroy();
  await logAdminAction('ADMIN_DELETE_COURSE', adminId, 'Course', courseId, `Deleted course record #${courseId}`);
  return { success: true };
};

const getAuditLogs = async (query = {}) => {
  const { page, size, limit, offset } = parsePagination(query, 10);
  const where = query.action ? { action: query.action } : {};
  const { count, rows } = await AuditLog.findAndCountAll({
    where,
    include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'role'] }],
    order: [['created_at', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });
  const meta = buildPaginationMeta(count, page, size);
  return { ...meta, meta, logs: rows };
};

const getChatSearchLogs = async (query = {}) => {
  const { page, size, limit, offset } = parsePagination(query, 10);
  const where = {};
  if (query.source) where.source = query.source;
  if (query.search) {
    const term = `%${String(query.search).trim()}%`;
    where[Op.or] = [
      { query: { [Op.like]: term } },
      { user_email: { [Op.like]: term } },
      { classified_category: { [Op.like]: term } },
      { response_summary: { [Op.like]: term } },
    ];
  }
  const { count, rows } = await ChatSearchLog.findAndCountAll({
    where,
    include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'role'], required: false }],
    order: [['created_at', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });
  const meta = buildPaginationMeta(count, page, size);
  return { ...meta, meta, logs: rows };
};

module.exports = { getDashboardStats, updateCourse, deleteCourse, getAuditLogs, getChatSearchLogs };
