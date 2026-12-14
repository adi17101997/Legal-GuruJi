const { Op } = require('sequelize');
const { Lawyer, User, Availability, LawyerVerification } = require('../models');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

const USER_ATTRS = ['id', 'full_name', 'email', 'avatar_url', 'phone'];

class LawyerService {
  async getLawyers(query = {}) {
    const { search, practice_area, location, verification_status, is_available, sort_by = 'experience_desc' } = query;
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { verification_status: verification_status || 'VERIFIED' };
    const userWhere = { status: 'ACTIVE' };

    if (is_available !== undefined) where.is_available = is_available === 'true' || is_available === true;
    if (location) where[Op.or] = [{ city: { [Op.like]: `%${location}%` } }, { state: { [Op.like]: `%${location}%` } }];
    if (search) userWhere[Op.or] = [{ full_name: { [Op.like]: `%${search}%` } }, { email: { [Op.like]: `%${search}%` } }];

    const orderMap = {
      rating_desc: [['rating', 'DESC']],
      fee_asc: [['consultation_fee', 'ASC']],
      fee_desc: [['consultation_fee', 'DESC']],
    };
    const order = orderMap[sort_by] || [['experience_years', 'DESC']];
    const hasPracticeFilter = Boolean(practice_area);

    const { count, rows } = await Lawyer.findAndCountAll({
      where,
      include: [
        { model: User, as: 'user', where: userWhere, attributes: USER_ATTRS },
        { model: Availability, as: 'availabilities', where: { is_active: true }, required: false },
      ],
      order,
      ...(limit && !hasPracticeFilter ? { limit, offset } : {}),
      distinct: true,
    });

    const filteredRows = hasPracticeFilter
      ? rows.filter((lawyer) => (lawyer.practice_areas || []).some((a) => a.toLowerCase().includes(practice_area.toLowerCase())))
      : rows;
    const total = hasPracticeFilter ? filteredRows.length : count;
    const pagedRows = hasPracticeFilter && limit ? filteredRows.slice(offset, offset + limit) : filteredRows;

    return { total, meta: buildPaginationMeta(total, page, size), lawyers: pagedRows };
  }

  async getLawyerById(id) {
    const lawyer = await Lawyer.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: USER_ATTRS },
        { model: Availability, as: 'availabilities' },
        { model: LawyerVerification, as: 'verifications', limit: 5, order: [['created_at', 'DESC']] },
      ],
    });
    if (!lawyer) {
      const error = new Error('Lawyer not found.');
      error.statusCode = 404;
      throw error;
    }
    return lawyer;
  }

  getLawyerByUserId(userId) {
    return Lawyer.findOne({
      where: { user_id: userId },
      include: [
        { model: User, as: 'user', attributes: USER_ATTRS },
        { model: Availability, as: 'availabilities' },
        { model: LawyerVerification, as: 'verifications' },
      ],
    });
  }

  async setAvailability(lawyerId, availabilities) {
    await Availability.destroy({ where: { lawyer_id: lawyerId } });
    const records = availabilities.map((slot) => ({
      lawyer_id: lawyerId,
      day_of_week: slot.day_of_week,
      start_time: slot.start_time,
      end_time: slot.end_time,
      slot_duration_minutes: slot.slot_duration_minutes || 30,
      is_active: slot.is_active !== undefined ? slot.is_active : true,
    }));
    return Availability.bulkCreate(records);
  }

  async submitVerification(lawyerId, { bar_id_doc_url, certificate_doc_url, id_proof_url, verification_notes }) {
    const lawyer = await Lawyer.findByPk(lawyerId);
    if (!lawyer) {
      const error = new Error('Lawyer not found');
      error.statusCode = 404;
      throw error;
    }
    const verification = await LawyerVerification.create({
      lawyer_id: lawyerId, bar_id_doc_url, certificate_doc_url, id_proof_url, verification_notes, status: 'PENDING',
    });
    lawyer.verification_status = 'PENDING';
    await lawyer.save();
    return verification;
  }
}

module.exports = new LawyerService();
