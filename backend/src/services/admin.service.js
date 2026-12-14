const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');
const {
  User,
  Advocate,
  Availability,
  Client,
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
  PlatformSetting,
  Course,
  Module,
  Lesson,
  UserProgress
} = require('../models');

class AdminService {
  /**
   * Executive Dashboard KPIs
   */
  async getDashboardStats() {
    const totalUsers = await User.count();
    const totalClients = await User.count({ where: { role: { [Op.in]: ['CLIENT', 'STUDENT'] } } });
    const totalAdvocates = await Advocate.count();
    const verifiedAdvocates = await Advocate.count({ where: { verification_status: 'VERIFIED' } });
    const pendingVerifications = await AdvocateVerification.count({ where: { status: 'PENDING' } });

    const totalCourses = await Course.count();
    const totalLaws = await Law.count({ where: { is_active: true } });
    const totalSections = await Section.count();
    const totalArticles = await LegalArticle.count({ where: { status: 'PUBLISHED' } });
    const totalCategories = await LegalCategory.count({ where: { is_active: true } });

    const totalRequests = await LegalRequest.count();
    const pendingRequests = await LegalRequest.count({
      where: { status: { [Op.in]: ['NEW', 'UNDER_REVIEW'] } },
    });
    const activeCases = await Case.count({ where: { status: 'ACTIVE' } });
    const totalAppointments = await Appointment.count();

    return {
      users: {
        total: totalUsers,
        clients: totalClients,
        advocates: totalAdvocates,
      },
      advocates: {
        total: totalAdvocates,
        verified: verifiedAdvocates,
        pending_verification: pendingVerifications,
      },
      courses: {
        total: totalCourses,
      },
      statutoryKnowledge: {
        laws: totalLaws,
        sections: totalSections,
        articles: totalArticles,
        categories: totalCategories,
      },
      legalAssistance: {
        total_requests: totalRequests,
        pending_requests: pendingRequests,
        active_cases: activeCases,
        appointments: totalAppointments,
      },
    };
  }

  /**
   * ==========================================
   * 1. USER & STUDENT MANAGEMENT (CRUD)
   * ==========================================
   */
  async getUsers(query = {}) {
    const { page, size, limit, offset } = parsePagination(query, 10);

    const where = {};
    if (query.role) where.role = query.role;
    if (query.status) where.status = query.status;
    if (query.search) {
      const s = `%${query.search}%`;
      where[Op.or] = [
        { full_name: { [Op.like]: s } },
        { email: { [Op.like]: s } },
        { phone: { [Op.like]: s } },
      ];
    }

    const { count, rows } = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password_hash'] },
      include: [
        { model: Client, as: 'client_profile', required: false },
        { model: Advocate, as: 'advocate_profile', required: false },
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });

    const meta = buildPaginationMeta(count, page, size);
    return {
      ...meta,
      meta,
      users: rows,
    };
  }

  async createUser(data, adminId) {
    const existing = await User.findOne({ where: { email: data.email } });
    if (existing) throw new Error('A user with this email address already exists.');

    const passwordHash = await bcrypt.hash(data.password || 'LegalGuruji@2026', 10);

    const user = await User.create({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone || null,
      password_hash: passwordHash,
      role: data.role || 'CLIENT',
      status: data.status || 'ACTIVE',
      avatar_url: data.avatar_url || null,
    });

    if (data.role === 'CLIENT' || data.role === 'STUDENT') {
      await Client.create({
        user_id: user.id,
        city: data.city || null,
        state: data.state || null,
      });
    } else if (data.role === 'ADVOCATE' || data.role === 'LAWYER') {
      await Advocate.create({
        user_id: user.id,
        bar_council_enrollment_number: data.bar_council_enrollment_number || `BCI/${Date.now().toString().slice(-6)}`,
        state_bar_council: data.state_bar_council || 'State Bar Council',
        experience_years: Number(data.experience_years) || 1,
        city: data.city || 'New Delhi',
        state: data.state || 'Delhi',
        practice_areas: data.practice_areas || ['Civil Procedure & Litigation'],
        consultation_fee: Number(data.consultation_fee) || 500,
        verification_status: 'VERIFIED',
        is_published: true,
      });
    }

    try {
      await AuditLog.create({
        action: 'ADMIN_CREATE_USER',
        user_id: adminId || null,
        entity_type: 'User',
        entity_id: String(user.id),
        description: `Created user ${user.full_name} with role ${user.role}`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return user;
  }

  async updateUser(userId, data, adminId) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found.');

    if (data.full_name !== undefined) user.full_name = data.full_name;
    if (data.email !== undefined) user.email = data.email;
    if (data.phone !== undefined) user.phone = data.phone;
    if (data.role !== undefined) user.role = data.role;
    if (data.status !== undefined) user.status = data.status;
    if (data.password) {
      user.password_hash = await bcrypt.hash(data.password, 10);
    }
    await user.save();

    try {
      await AuditLog.create({
        action: 'ADMIN_UPDATE_USER',
        user_id: adminId || null,
        entity_type: 'User',
        entity_id: String(user.id),
        description: `Updated profile details for user #${user.id} (${user.email})`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return user;
  }

  async deleteUser(userId, adminId) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found.');

    await Advocate.destroy({ where: { user_id: userId } });
    await Client.destroy({ where: { user_id: userId } });
    await user.destroy();

    try {
      await AuditLog.create({
        action: 'ADMIN_DELETE_USER',
        user_id: adminId || null,
        entity_type: 'User',
        entity_id: String(userId),
        description: `Deleted user record #${userId}`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return { success: true };
  }

  async updateUserRole(userId, newRole, adminId) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found.');

    const oldRole = user.role;
    user.role = newRole;
    await user.save();

    try {
      await AuditLog.create({
        action: 'ADMIN_UPDATE_ROLE',
        user_id: adminId || null,
        entity_type: 'User',
        entity_id: String(userId),
        description: `Changed user #${userId} role from ${oldRole} to ${newRole}`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return user;
  }

  async updateUserStatus(userId, newStatus, adminId) {
    const user = await User.findByPk(userId);
    if (!user) throw new Error('User not found.');

    user.status = newStatus;
    await user.save();

    try {
      await AuditLog.create({
        action: 'ADMIN_UPDATE_USER_STATUS',
        user_id: adminId || null,
        entity_type: 'User',
        entity_id: String(userId),
        description: `Set status of user #${userId} to ${newStatus}`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return user;
  }

  /**
   * ==========================================
   * 2. ADVOCATES & LAWYERS MANAGEMENT (CRUD)
   * ==========================================
   */
  async getAdvocates(query = {}) {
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
        {
          model: User,
          as: 'user',
          attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url', 'status'],
        },
        {
          model: Availability,
          as: 'availabilities',
          required: false,
        },
      ],
      order: [['experience_years', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });

    return {
      advocates: rows,
      meta: buildPaginationMeta(count, page, size),
    };
  }

  async updateAdvocateAvailability(advocateId, availabilities = []) {
    const advocate = await Advocate.findByPk(advocateId);
    if (!advocate) throw new Error('Advocate not found.');

    await Availability.destroy({ where: { advocate_id: advocate.id } });
    const created = [];
    for (const item of availabilities) {
      const slot = await Availability.create({
        advocate_id: advocate.id,
        day_of_week: Number(item.day_of_week),
        start_time: item.start_time,
        end_time: item.end_time,
        slot_duration_minutes: Number(item.slot_duration_minutes) || 30,
        is_active: true,
      });
      created.push(slot);
    }
    return created;
  }

  async updateAdvocate(advocateId, data, adminId) {
    const advocate = await Advocate.findByPk(advocateId, {
      include: [{ model: User, as: 'user' }],
    });
    if (!advocate) throw new Error('Advocate not found.');

    if (data.bar_council_enrollment_number) advocate.bar_council_enrollment_number = data.bar_council_enrollment_number;
    if (data.state_bar_council) advocate.state_bar_council = data.state_bar_council;
    if (data.experience_years !== undefined) advocate.experience_years = Number(data.experience_years);
    if (data.city) advocate.city = data.city;
    if (data.state) advocate.state = data.state;
    if (data.consultation_fee !== undefined) advocate.consultation_fee = Number(data.consultation_fee);
    if (data.bio !== undefined) advocate.bio = data.bio;
    if (data.office_address !== undefined) advocate.office_address = data.office_address;
    if (data.verification_status) advocate.verification_status = data.verification_status;
    if (data.is_published !== undefined) advocate.is_published = data.is_published;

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

    try {
      await AuditLog.create({
        action: 'ADMIN_UPDATE_ADVOCATE',
        user_id: adminId || null,
        entity_type: 'Advocate',
        entity_id: String(advocateId),
        description: `Updated advocate #${advocateId} profile details in real time`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return advocate;
  }

  async deleteAdvocate(advocateId, adminId) {
    const advocate = await Advocate.findByPk(advocateId);
    if (!advocate) throw new Error('Advocate not found.');

    await advocate.destroy();

    try {
      await AuditLog.create({
        action: 'ADMIN_DELETE_ADVOCATE',
        user_id: adminId || null,
        entity_type: 'Advocate',
        entity_id: String(advocateId),
        description: `Deleted advocate profile #${advocateId}`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return { success: true };
  }

  async getPendingVerifications(query = {}) {
    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = {};
    if (query.status) where.status = query.status;

    const { count, rows } = await AdvocateVerification.findAndCountAll({
      where,
      include: [
        {
          model: Advocate,
          as: 'advocate',
          include: [
            {
              model: User,
              as: 'user',
              attributes: ['id', 'full_name', 'email', 'phone', 'avatar_url'],
            },
          ],
        },
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });

    return {
      verifications: rows,
      meta: buildPaginationMeta(count, page, size),
    };
  }

  async verifyAdvocate(verificationId, status, reviewRemarks, adminId) {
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
      if (status === 'VERIFIED') {
        verification.advocate.verification_status = 'VERIFIED';
        verification.advocate.is_published = true;
        verification.advocate.verified_at = new Date();
      } else if (status === 'REJECTED') {
        verification.advocate.verification_status = 'REJECTED';
        verification.advocate.is_published = false;
      }
      await verification.advocate.save();
    }

    try {
      await AuditLog.create({
        action: status === 'VERIFIED' ? 'ADMIN_VERIFY_ADVOCATE' : 'ADMIN_REJECT_ADVOCATE',
        user_id: adminId || null,
        entity_type: 'Advocate',
        entity_id: String(verification.advocate_id),
        description: `${status} advocate #${verification.advocate_id} verification request: ${reviewRemarks || ''}`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return verification;
  }

  /**
   * ==========================================
   * 3. COURSE & CURRICULUM MANAGEMENT (CRUD)
   * ==========================================
   */
  async updateCourse(courseId, data, adminId) {
    const course = await Course.findByPk(courseId);
    if (!course) throw new Error('Course not found.');

    if (data.title) course.title = data.title;
    if (data.description) course.description = data.description;
    if (data.legal_category_id || data.category_id) {
      course.category_id = data.legal_category_id || data.category_id;
    }
    if (data.difficulty) course.difficulty = data.difficulty;
    if (data.estimated_duration_minutes) course.estimated_duration_minutes = Number(data.estimated_duration_minutes);
    if (data.thumbnail_url) course.thumbnail_url = data.thumbnail_url;
    if (data.status) course.status = data.status;
    if (data.is_featured !== undefined) course.is_featured = Boolean(data.is_featured);

    await course.save();

    try {
      await AuditLog.create({
        action: 'ADMIN_UPDATE_COURSE',
        user_id: adminId || null,
        entity_type: 'Course',
        entity_id: String(courseId),
        description: `Updated course #${courseId} (${course.title}) in database`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return course;
  }

  async deleteCourse(courseId, adminId) {
    const course = await Course.findByPk(courseId);
    if (!course) throw new Error('Course not found.');

    await Module.destroy({ where: { course_id: courseId } });
    await UserProgress.destroy({ where: { course_id: courseId } });
    await course.destroy();

    try {
      await AuditLog.create({
        action: 'ADMIN_DELETE_COURSE',
        user_id: adminId || null,
        entity_type: 'Course',
        entity_id: String(courseId),
        description: `Deleted course record #${courseId}`,
      });
    } catch (e) {
      console.error('AuditLog error:', e.message);
    }

    return { success: true };
  }

  /**
   * ==========================================
   * 4. AUDIT LOGS
   * ==========================================
   */
  async getAuditLogs(query = {}) {
    const { page, size, limit, offset } = parsePagination(query, 10);

    const where = {};
    if (query.action) where.action = query.action;

    const { count, rows } = await AuditLog.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'full_name', 'email', 'role'],
        },
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });

    const meta = buildPaginationMeta(count, page, size);
    return {
      ...meta,
      meta,
      logs: rows,
    };
  }

  /**
   * Admin-only Chatbot & Search History Logs
   */
  async getChatSearchLogs(query = {}) {
    const { page, size, limit, offset } = parsePagination(query, 10);

    const where = {};
    if (query.source) {
      where.source = query.source;
    }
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
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'full_name', 'email', 'role'],
          required: false,
        },
      ],
      order: [['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });

    const meta = buildPaginationMeta(count, page, size);
    return {
      ...meta,
      meta,
      logs: rows,
    };
  }
}

module.exports = new AdminService();
