const { LegalCategory, Law, LegalArticle } = require('../models');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

class LegalCategoryService {
  async getAllCategories(query = {}) {
    const includeInactive = query === true || query.all === 'true' || query.include_inactive === 'true';
    const { page, size, limit, offset } = parsePagination(typeof query === 'object' ? query : {}, 10);
    const where = includeInactive && query?.include_inactive === 'true' ? {} : query === true ? {} : { is_active: true };
    const { count, rows: categories } = await LegalCategory.findAndCountAll({
      where,
      order: [['display_order', 'ASC'], ['name', 'ASC']],
      include: [
        { model: Law, as: 'laws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'status', 'description'], required: false },
        { model: Law, as: 'mappedLaws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'status', 'description'], required: false },
        { model: LegalArticle, as: 'articles', attributes: ['id', 'title', 'slug', 'status'], where: { status: 'PUBLISHED' }, required: false }
      ],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });

    const mapped = categories.map((cat) => {
      const json = cat.toJSON();
      const merged = new Map();
      [...(json.laws || []), ...(json.mappedLaws || [])].forEach((law) => {
        merged.set(law.id, law);
      });
      json.laws = Array.from(merged.values());
      delete json.mappedLaws;
      return json;
    });

    return {
      categories: mapped,
      meta: buildPaginationMeta(count, page, size),
    };
  }

  async getCategoryBySlug(slug) {
    const category = await LegalCategory.findOne({
      where: { slug },
      include: [
        { model: Law, as: 'laws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'description', 'status'], required: false },
        { model: Law, as: 'mappedLaws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'description', 'status'], required: false },
        { model: LegalArticle, as: 'articles', where: { status: 'PUBLISHED' }, required: false }
      ]
    });

    if (!category) {
      const error = new Error('Legal category not found.');
      error.statusCode = 404;
      throw error;
    }
    const json = category.toJSON();
    const merged = new Map();
    [...(json.laws || []), ...(json.mappedLaws || [])].forEach((law) => merged.set(law.id, law));
    json.laws = Array.from(merged.values());
    delete json.mappedLaws;
    return json;
  }

  async getCategoryById(id) {
    const category = await LegalCategory.findByPk(id, {
      include: [
        { model: Law, as: 'laws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'description', 'status'], required: false },
        { model: Law, as: 'mappedLaws', where: { is_active: true }, attributes: ['id', 'title', 'short_name', 'slug', 'year', 'description', 'status'], required: false },
        { model: LegalArticle, as: 'articles', where: { status: 'PUBLISHED' }, required: false }
      ]
    });

    if (!category) {
      const error = new Error('Legal category not found.');
      error.statusCode = 404;
      throw error;
    }
    const json = category.toJSON();
    const merged = new Map();
    [...(json.laws || []), ...(json.mappedLaws || [])].forEach((law) => merged.set(law.id, law));
    json.laws = Array.from(merged.values());
    delete json.mappedLaws;
    return json;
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
