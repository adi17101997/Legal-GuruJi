const { LegalCategory, Law, LegalArticle } = require('../models');

class LegalCategoryService {
  async getAllCategories(includeInactive = false) {
    const where = includeInactive ? {} : { is_active: true };
    return await LegalCategory.findAll({
      where,
      order: [['display_order', 'ASC'], ['name', 'ASC']],
      include: [
        { model: Law, as: 'laws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'status', 'description'], required: false },
        { model: LegalArticle, as: 'articles', attributes: ['id', 'title', 'slug', 'status'], where: { status: 'PUBLISHED' }, required: false }
      ]
    });
  }

  async getCategoryBySlug(slug) {
    const category = await LegalCategory.findOne({
      where: { slug },
      include: [
        { model: Law, as: 'laws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'description', 'status'], required: false },
        { model: LegalArticle, as: 'articles', where: { status: 'PUBLISHED' }, required: false }
      ]
    });

    if (!category) {
      const error = new Error('Legal category not found.');
      error.statusCode = 404;
      throw error;
    }
    return category;
  }

  async getCategoryById(id) {
    const category = await LegalCategory.findByPk(id, {
      include: [
        { model: Law, as: 'laws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'description', 'status'], required: false },
        { model: LegalArticle, as: 'articles', where: { status: 'PUBLISHED' }, required: false }
      ]
    });

    if (!category) {
      const error = new Error('Legal category not found.');
      error.statusCode = 404;
      throw error;
    }
    return category;
  }

  async createCategory(data) {
    const slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return await LegalCategory.create({
      ...data,
      slug
    });
  }

  async updateCategory(id, data) {
    const category = await LegalCategory.findByPk(id);
    if (!category) {
      const error = new Error('Category not found.');
      error.statusCode = 404;
      throw error;
    }
    if (data.name && data.name !== category.name) {
      data.slug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    return await category.update(data);
  }
}

module.exports = new LegalCategoryService();
