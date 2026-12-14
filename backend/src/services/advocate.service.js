const { Op } = require('sequelize');
const { Advocate, User, AdvocateVerification, Availability, AuditLog } = require('../models');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');
const { registerAdvocate } = require('./advocate/advocateAuth.helper');
const availabilityHelper = require('./advocate/advocateAvailability.helper');

class AdvocateService {
  registerAdvocate(data, file) {
    return registerAdvocate(data, file);
  }

  async getPublicAdvocates(query = {}) {
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = query.verified_only === 'true' ? { verification_status: 'VERIFIED', is_published: true } : {};
    const userWhere = { status: 'ACTIVE' };

    if (query.search) {
      const s = `%${query.search}%`;
      userWhere[Op.or] = [{ full_name: { [Op.like]: s } }, { email: { [Op.like]: s } }];
    }
    if (query.location) {
      const loc = `%${query.location}%`;
      where[Op.or] = [{ city: { [Op.like]: loc } }, { state: { [Op.like]: loc } }];
    }

    const orderMap = {
      fee_asc: [['consultation_fee', 'ASC']],
      fee_desc: [['consultation_fee', 'DESC']],
      rating_desc: [['rating', 'DESC']],
    };
    const order = orderMap[query.sort_by] || [['experience_years', 'DESC']];
    const hasPracticeFilter = Boolean(query.practice_area);

    const { count, rows } = await Advocate.findAndCountAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['id', 'full_name', 'avatar_url', 'email', 'phone'], where: userWhere },
        { model: Availability, as: 'availabilities', where: { is_active: true }, required: false },
      ],
      order,
      ...(limit && !hasPracticeFilter ? { limit, offset } : {}),
      distinct: true,
    });

    const filtered = hasPracticeFilter
      ? rows.filter((adv) => (adv.practice_areas || []).some((a) => a.toLowerCase().includes(query.practice_area.toLowerCase())))
      : rows;
    const total = hasPracticeFilter ? filtered.length : count;
    const paged = hasPracticeFilter && limit ? filtered.slice(offset, offset + limit) : filtered;
    const meta = buildPaginationMeta(total, page, size);
    return { ...meta, meta, advocates: paged };
  }

  async getAdvocateById(id) {
    const advocate = await Advocate.findByPk(id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'avatar_url', 'phone'] },
        { model: Availability, as: 'availabilities', where: { is_active: true }, required: false },
      ],
    });
    if (!advocate) throw new Error('Advocate not found.');
    return advocate;
  }

  async getMyProfile(userId) {
    const advocate = await Advocate.findOne({
      where: { user_id: userId },
      include: [
        { model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'avatar_url', 'phone'] },
        { model: Availability, as: 'availabilities' },
        { model: AdvocateVerification, as: 'verifications', order: [['created_at', 'DESC']] },
      ],
    });
    if (!advocate) throw new Error('Advocate chamber profile not found for this account.');
    return advocate;
  }

  async updateProfile(userId, data) {
    const advocate = await Advocate.findOne({ where: { user_id: userId } });
    if (!advocate) throw new Error('Advocate profile not found.');

    ['experience_years', 'city', 'state', 'office_address', 'bio', 'practice_areas', 'languages', 'consultation_fee', 'is_available'].forEach((f) => {
      if (data[f] !== undefined) advocate[f] = data[f];
    });
    await advocate.save();
    return advocate;
  }

  async submitVerification(userId, file, documentType = 'BAR_COUNCIL_ID') {
    const advocate = await Advocate.findOne({ where: { user_id: userId } });
    if (!advocate) throw new Error('Advocate profile not found.');

    const verification = await AdvocateVerification.create({
      advocate_id: advocate.id, document_type: documentType,
      document_url: `/uploads/documents/${file.filename}`, status: 'PENDING',
    });
    advocate.verification_status = 'VERIFICATION_PENDING';
    await advocate.save();
    await AuditLog.create({ action: 'ADVOCATE_SUBMIT_VERIFICATION', user_id: userId, entity_name: 'AdvocateVerification', entity_id: verification.id });
    return verification;
  }
}

Object.assign(AdvocateService.prototype, availabilityHelper);

module.exports = new AdvocateService();
