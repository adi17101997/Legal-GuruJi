const users = require('./admin/adminUsers.service');
const advocates = require('./admin/adminAdvocates.service');
const stats = require('./admin/adminStats.service');

class AdminService {}

Object.assign(
  AdminService.prototype,
  users,
  advocates,
  stats
);

module.exports = new AdminService();
