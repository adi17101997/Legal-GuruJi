const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { parsePagination, buildPaginationMeta } = require('../../utils/pagination.util');
const { User, Advocate, Client } = require('../../models');
const { logAdminAction } = require('./adminAudit.helper');

const getUsers = async (query = {}) => {
  const { page, size, limit, offset } = parsePagination(query, 10);
  const where = {};
  if (query.role) where.role = query.role;
  if (query.status) where.status = query.status;
  if (query.search) {
    const s = `%${query.search}%`;
    where[Op.or] = [{ full_name: { [Op.like]: s } }, { email: { [Op.like]: s } }, { phone: { [Op.like]: s } }];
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
  return { ...meta, meta, users: rows };
};

const createUser = async (data, adminId) => {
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
    await Client.create({ user_id: user.id, city: data.city || null, state: data.state || null });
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

  await logAdminAction('ADMIN_CREATE_USER', adminId, 'User', user.id, `Created user ${user.full_name} with role ${user.role}`);
  return user;
};

const updateUser = async (userId, data, adminId) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found.');

  ['full_name', 'email', 'phone', 'role', 'status'].forEach((field) => {
    if (data[field] !== undefined) user[field] = data[field];
  });
  if (data.password) user.password_hash = await bcrypt.hash(data.password, 10);
  await user.save();

  await logAdminAction('ADMIN_UPDATE_USER', adminId, 'User', user.id, `Updated profile details for user #${user.id} (${user.email})`);
  return user;
};

const deleteUser = async (userId, adminId) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found.');
  await Advocate.destroy({ where: { user_id: userId } });
  await Client.destroy({ where: { user_id: userId } });
  await user.destroy();
  await logAdminAction('ADMIN_DELETE_USER', adminId, 'User', userId, `Deleted user record #${userId}`);
  return { success: true };
};

const updateUserRole = async (userId, newRole, adminId) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found.');
  const oldRole = user.role;
  user.role = newRole;
  await user.save();
  await logAdminAction('ADMIN_UPDATE_ROLE', adminId, 'User', userId, `Changed user #${userId} role from ${oldRole} to ${newRole}`);
  return user;
};

const updateUserStatus = async (userId, newStatus, adminId) => {
  const user = await User.findByPk(userId);
  if (!user) throw new Error('User not found.');
  user.status = newStatus;
  await user.save();
  await logAdminAction('ADMIN_UPDATE_USER_STATUS', adminId, 'User', userId, `Set status of user #${userId} to ${newStatus}`);
  return user;
};

module.exports = { getUsers, createUser, updateUser, deleteUser, updateUserRole, updateUserStatus };
