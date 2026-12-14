const { Op } = require('sequelize');
const { parsePagination, buildPaginationMeta } = require('../../utils/pagination.util');
const { User, Advocate, Availability, AdvocateVerification } = require('../../models');
const { logAdminAction } = require('./adminAudit.helper');

const getAdvocates = async (query = {}) => {
  const { page, size, limit, offset } = parsePagination(query, 10);
  const where = {};
  if (query.verification_status) where.verification_status = query.verification_status;
  if (query.search) {
    const s = `%${query.search}%`;
    where[Op.or] = [
      { bar_council_enrollment_number: { [Op.like]: s } },
      { state_bar_council: { [Op.like]: s } },
      { city: { [Op.like]: s } },
    ];
  }

  const { count, rows } = await Advocate.findAndCountAll({
    where,
    include: [
      { model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url', 'status'] },
      { model: Availability, as: 'availabilities', required: false },
    ],
    order: [['experience_years', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });

  return { advocates: rows, meta: buildPaginationMeta(count, page, size) };
};

const updateAdvocateAvailability = async (advocateId, availabilities = []) => {
  const advocate = await Advocate.findByPk(advocateId);
  if (!advocate) throw new Error('Advocate not found.');

  await Availability.destroy({ where: { advocate_id: advocate.id } });
  const created = [];
  for (const item of availabilities) {
    created.push(
      await Availability.create({
        advocate_id: advocate.id,
        day_of_week: Number(item.day_of_week),
        start_time: item.start_time,
        end_time: item.end_time,
        slot_duration_minutes: Number(item.slot_duration_minutes) || 30,
        is_active: true,
      })
    );
  }
  return created;
};

const updateAdvocate = async (advocateId, data, adminId) => {
  const advocate = await Advocate.findByPk(advocateId, { include: [{ model: User, as: 'user' }] });
  if (!advocate) throw new Error('Advocate not found.');

  ['bar_council_enrollment_number', 'state_bar_council', 'city', 'state', 'verification_status'].forEach((f) => {
    if (data[f]) advocate[f] = data[f];
  });
  ['bio', 'office_address', 'is_published'].forEach((f) => {
    if (data[f] !== undefined) advocate[f] = data[f];
  });
  if (data.experience_years !== undefined) advocate.experience_years = Number(data.experience_years);
  if (data.consultation_fee !== undefined) advocate.consultation_fee = Number(data.consultation_fee);
  if (data.practice_areas) {
    advocate.practice_areas = Array.isArray(data.practice_areas)
      ? data.practice_areas
      : typeof data.practice_areas === 'string'
      ? data.practice_areas.split(',').map((s) => s.trim())
      : advocate.practice_areas;
  }

  await advocate.save();
  if (advocate.user && data.full_name) {
    advocate.user.full_name = data.full_name;
    if (data.phone) advocate.user.phone = data.phone;
    await advocate.user.save();
  }

  await logAdminAction('ADMIN_UPDATE_ADVOCATE', adminId, 'Advocate', advocateId, `Updated advocate #${advocateId} profile details in real time`);
  return advocate;
};

const deleteAdvocate = async (advocateId, adminId) => {
  const advocate = await Advocate.findByPk(advocateId);
  if (!advocate) throw new Error('Advocate not found.');
  await advocate.destroy();
  await logAdminAction('ADMIN_DELETE_ADVOCATE', adminId, 'Advocate', advocateId, `Deleted advocate profile #${advocateId}`);
  return { success: true };
};

const getPendingVerifications = async (query = {}) => {
  const { page, size, limit, offset } = parsePagination(query, 10);
  const where = {};
  if (query.status) where.status = query.status;

  const { count, rows } = await AdvocateVerification.findAndCountAll({
    where,
    include: [
      {
        model: Advocate,
        as: 'advocate',
        include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'] }],
      },
    ],
    order: [['created_at', 'DESC']],
    ...(limit ? { limit, offset } : {}),
    distinct: true,
  });

  return { verifications: rows, meta: buildPaginationMeta(count, page, size) };
};

const verifyAdvocate = async (verificationId, status, reviewRemarks, adminId) => {
  const verification = await AdvocateVerification.findByPk(verificationId, {
    include: [{ model: Advocate, as: 'advocate' }],
  });
  if (!verification) throw new Error('Verification application not found.');

  verification.status = status;
  verification.review_remarks = reviewRemarks;
  verification.reviewed_by = adminId;
  verification.reviewed_at = new Date();
  await verification.save();

  if (verification.advocate) {
    verification.advocate.verification_status = status === 'VERIFIED' ? 'VERIFIED' : status === 'REJECTED' ? 'REJECTED' : verification.advocate.verification_status;
    verification.advocate.is_published = status === 'VERIFIED';
    if (status === 'VERIFIED') verification.advocate.verified_at = new Date();
    await verification.advocate.save();
  }

  const action = status === 'VERIFIED' ? 'ADMIN_VERIFY_ADVOCATE' : 'ADMIN_REJECT_ADVOCATE';
  await logAdminAction(action, adminId, 'Advocate', verification.advocate_id, `${status} advocate #${verification.advocate_id} verification request: ${reviewRemarks || ''}`);
  return verification;
};

module.exports = { getAdvocates, updateAdvocateAvailability, updateAdvocate, deleteAdvocate, getPendingVerifications, verifyAdvocate };
