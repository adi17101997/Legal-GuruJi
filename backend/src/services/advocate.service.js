const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const env = require('../config/env');
const {
  sequelize,
  Advocate,
  User,
  AdvocateVerification,
  Availability,
  LegalRequest,
  AuditLog
} = require('../models');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

class AdvocateService {
  /**
   * Advocate / Lawyer Self-Registration (Transactional)
   */
  async registerAdvocate(data, file) {
    const existingUser = await User.findOne({ where: { email: data.email } });
    if (existingUser) {
      throw new Error('An account with this email address already exists.');
    }

    const existingAdvocate = await Advocate.findOne({
      where: { bar_council_enrollment_number: data.bar_council_enrollment_number },
    });
    if (existingAdvocate) {
      throw new Error('An advocate with this Bar Council Enrollment Number is already registered.');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const { user, advocate } = await sequelize.transaction(async (t) => {
      const createdUser = await User.create(
        {
          full_name: data.full_name,
          email: data.email,
          phone: data.phone,
          password_hash: passwordHash,
          role: 'LAWYER',
          status: 'ACTIVE',
          avatar_url: data.avatar_url || null,
        },
        { transaction: t }
      );

      const createdAdvocate = await Advocate.create(
        {
          user_id: createdUser.id,
          bar_council_enrollment_number: data.bar_council_enrollment_number,
          state_bar_council: data.state_bar_council,
          experience_years: Number(data.experience_years) || 1,
          city: data.city,
          state: data.state,
          office_address: data.office_address || null,
          bio: data.bio || null,
          practice_areas: (() => {
            if (Array.isArray(data.practice_areas)) return data.practice_areas;
            if (typeof data.practice_areas === 'string') {
              try {
                return JSON.parse(data.practice_areas);
              } catch (e) {
                return data.practice_areas.split(',').map((s) => s.trim()).filter(Boolean);
              }
            }
            return ['Criminal Law & Procedure'];
          })(),
          languages: (() => {
            if (Array.isArray(data.languages)) return data.languages;
            if (typeof data.languages === 'string') {
              try {
                return JSON.parse(data.languages);
              } catch (e) {
                return data.languages.split(',').map((s) => s.trim()).filter(Boolean);
              }
            }
            return ['English', 'Hindi'];
          })(),
          consultation_fee: Number(data.consultation_fee) || 500.0,
          verification_status: 'VERIFIED',
          is_published: true,
          is_available: true,
          rating: 5.0,
        },
        { transaction: t }
      );

      if (file) {
        await AdvocateVerification.create(
          {
            advocate_id: createdAdvocate.id,
            document_type: data.document_type || 'BAR_COUNCIL_ID',
            document_url: `/uploads/documents/${file.filename}`,
            status: 'PENDING',
          },
          { transaction: t }
        );
      }

      for (let day = 1; day <= 5; day++) {
        await Availability.create(
          {
            advocate_id: createdAdvocate.id,
            day_of_week: day,
            start_time: '10:00',
            end_time: '18:00',
            slot_duration_minutes: 30,
            is_active: true,
          },
          { transaction: t }
        );
      }

      await AuditLog.create(
        {
          action: 'ADVOCATE_SELF_REGISTER',
          user_id: createdUser.id,
          entity_type: 'Advocate',
          entity_id: String(createdAdvocate.id),
          description: `Lawyer self-registered (${data.bar_council_enrollment_number}, ${data.state})`,
        },
        { transaction: t }
      );

      return { user: createdUser, advocate: createdAdvocate };
    });

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN }
    );

    return { user, advocate, token };
  }

  /**
   * Public Advocate Directory (Strictly API-Driven)
   */
  async getPublicAdvocates(query = {}) {
    const { page, size, limit, offset } = parsePagination(query, 10);

    const where =
      query.verified_only === 'true'
        ? { verification_status: 'VERIFIED', is_published: true }
        : {};

    const userWhere = { status: 'ACTIVE' };

    if (query.search) {
      const s = `%${query.search}%`;
      userWhere[Op.or] = [{ full_name: { [Op.like]: s } }, { email: { [Op.like]: s } }];
    }

    if (query.location) {
      const loc = `%${query.location}%`;
      where[Op.or] = [{ city: { [Op.like]: loc } }, { state: { [Op.like]: loc } }];
    }

    let order = [['experience_years', 'DESC']];
    if (query.sort_by === 'fee_asc') order = [['consultation_fee', 'ASC']];
    if (query.sort_by === 'fee_desc') order = [['consultation_fee', 'DESC']];
    if (query.sort_by === 'rating_desc') order = [['rating', 'DESC']];

    const hasPracticeFilter = Boolean(query.practice_area);

    const { count, rows } = await Advocate.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'full_name', 'avatar_url', 'email', 'phone'],
          where: userWhere,
        },
        {
          model: Availability,
          as: 'availabilities',
          where: { is_active: true },
          required: false,
        },
      ],
      order,
      ...(limit && !hasPracticeFilter ? { limit, offset } : {}),
      distinct: true,
    });

    let filtered = rows;
    if (hasPracticeFilter) {
      filtered = rows.filter((adv) => {
        const areas = adv.practice_areas || [];
        return areas.some(
          (a) => a.toLowerCase().includes(query.practice_area.toLowerCase())
        );
      });
    }

    const total = hasPracticeFilter ? filtered.length : count;
    const paged = hasPracticeFilter && limit ? filtered.slice(offset, offset + limit) : filtered;
    const meta = buildPaginationMeta(total, page, size);

    return {
      ...meta,
      meta,
      advocates: paged,
    };
  }

  /**
   * Get single advocate profile
   */
  async getAdvocateById(id) {
    const advocate = await Advocate.findByPk(id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'full_name', 'email', 'avatar_url', 'phone'],
        },
        {
          model: Availability,
          as: 'availabilities',
          where: { is_active: true },
          required: false,
        },
      ],
    });

    if (!advocate) {
      throw new Error('Advocate not found.');
    }
    return advocate;
  }

  async getMyProfile(userId) {
    const advocate = await Advocate.findOne({
      where: { user_id: userId },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'full_name', 'email', 'avatar_url', 'phone'],
        },
        {
          model: Availability,
          as: 'availabilities',
        },
        {
          model: AdvocateVerification,
          as: 'verifications',
          order: [['created_at', 'DESC']],
        },
      ],
    });

    if (!advocate) {
      throw new Error('Advocate chamber profile not found for this account.');
    }
    return advocate;
  }

  async updateProfile(userId, data) {
    const advocate = await Advocate.findOne({ where: { user_id: userId } });
    if (!advocate) {
      throw new Error('Advocate profile not found.');
    }

    const fields = [
      'experience_years',
      'city',
      'state',
      'office_address',
      'bio',
      'practice_areas',
      'languages',
      'consultation_fee',
      'is_available',
    ];

    fields.forEach((f) => {
      if (data[f] !== undefined) advocate[f] = data[f];
    });

    await advocate.save();
    return advocate;
  }

  async submitVerification(userId, file, documentType = 'BAR_COUNCIL_ID') {
    const advocate = await Advocate.findOne({ where: { user_id: userId } });
    if (!advocate) throw new Error('Advocate profile not found.');

    const verification = await AdvocateVerification.create({
      advocate_id: advocate.id,
      document_type: documentType,
      document_url: `/uploads/documents/${file.filename}`,
      status: 'PENDING',
    });

    advocate.verification_status = 'VERIFICATION_PENDING';
    await advocate.save();

    await AuditLog.create({
      action: 'ADVOCATE_SUBMIT_VERIFICATION',
      user_id: userId,
      entity_name: 'AdvocateVerification',
      entity_id: verification.id,
    });

    return verification;
  }

  async updateAvailability(userId, availabilities) {
    const advocate = await Advocate.findOne({ where: { user_id: userId } });
    if (!advocate) throw new Error('Advocate profile not found.');

    await Availability.destroy({ where: { advocate_id: advocate.id } });

    const created = [];
    for (const item of availabilities) {
      const slot = await Availability.create({
        advocate_id: advocate.id,
        day_of_week: item.day_of_week,
        start_time: item.start_time,
        end_time: item.end_time,
        slot_duration_minutes: item.slot_duration_minutes || 30,
        is_active: true,
      });
      created.push(slot);
    }
    return created;
  }

  /**
   * Bulk-save weekly availability timings for ALL registered lawyers/advocates (Admin/Owner)
   */
  async updateAllLawyersAvailability(availabilities = []) {
    const advocates = await Advocate.findAll({ attributes: ['id'] });
    const advocateIds = advocates.map((a) => a.id);
    if (advocateIds.length === 0) {
      return { updated_advocates: 0, slots_per_advocate: availabilities.length };
    }

    await sequelize.transaction(async (t) => {
      await Availability.destroy({
        where: { advocate_id: advocateIds },
        transaction: t,
      });

      const rows = [];
      for (const advocateId of advocateIds) {
        for (const item of availabilities) {
          rows.push({
            advocate_id: advocateId,
            day_of_week: Number(item.day_of_week),
            start_time: item.start_time,
            end_time: item.end_time,
            slot_duration_minutes: Number(item.slot_duration_minutes) || 30,
            is_active: true,
          });
        }
      }

      if (rows.length > 0) {
        await Availability.bulkCreate(rows, { transaction: t });
      }
    });

    return {
      updated_advocates: advocateIds.length,
      slots_per_advocate: availabilities.length,
    };
  }

  /**
   * Delete a specific day's availability slot or all slots for the authenticated advocate
   */
  async deleteAvailability(userId, dayOfWeek = null) {
    const advocate = await Advocate.findOne({ where: { user_id: userId } });
    if (!advocate) throw new Error('Advocate profile not found.');

    const where = { advocate_id: advocate.id };
    if (dayOfWeek !== null && dayOfWeek !== undefined && dayOfWeek !== '') {
      where.day_of_week = Number(dayOfWeek);
    }

    const deleted = await Availability.destroy({ where });
    return { deleted };
  }
}

module.exports = new AdvocateService();
