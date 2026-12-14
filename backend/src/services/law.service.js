const { Op } = require('sequelize');
const { Law, Section, LegalCategory, Jurisdiction } = require('../models');
const cache = require('../config/cache');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');
const lawDetail = require('./law/lawDetail.helper');

class LawService {
  async getAllLaws(query = {}) {
    const cacheKey = `laws:list:${JSON.stringify(query)}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const { page, size, limit, offset } = parsePagination(query, 10);
    const where = { is_active: true };
    if (query.category_id) where.legal_category_id = query.category_id;
    if (query.law_type) where.law_type = query.law_type;
    if (query.status) where.status = query.status;
    if (query.seventh_schedule_list) where.seventh_schedule_list = query.seventh_schedule_list;
    if (query.jurisdiction) where.jurisdiction = query.jurisdiction;
    if (query.is_featured === 'true') where.is_featured = true;

    if (query.letter && /^[A-Za-z]$/.test(query.letter.trim())) {
      const ch = query.letter.trim();
      where[Op.or] = [{ short_name: { [Op.like]: `${ch}%` } }, { title: { [Op.like]: `The ${ch}%` } }, { title: { [Op.like]: `${ch}%` } }];
    }
    if (query.search) {
      const s = `%${query.search}%`;
      where[Op.or] = [{ title: { [Op.like]: s } }, { short_name: { [Op.like]: s } }, { hindi_title: { [Op.like]: s } }, { description: { [Op.like]: s } }, { act_number: { [Op.like]: s } }];
    }

    const { count, rows } = await Law.findAndCountAll({
      where,
      include: [
        { model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] },
        { model: Jurisdiction, as: 'jurisdictionRef', attributes: ['id', 'code', 'name', 'type'], required: false },
        { model: Section, as: 'sections', attributes: ['id'] },
      ],
      order: [['is_featured', 'DESC'], ['year', 'DESC'], ['title', 'ASC']],
      ...(limit ? { limit, offset } : {}),
      distinct: true,
    });

    const meta = buildPaginationMeta(count, page, size);
    const result = {
      ...meta,
      meta,
      laws: rows.map((law) => {
        const json = law.toJSON();
        json.section_count = json.sections?.length || 0;
        delete json.sections;
        return json;
      }),
    };
    await cache.set(cacheKey, result, 180);
    return result;
  }

  async createLaw(data) {
    let slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (await Law.findOne({ where: { slug } })) slug = `${slug}-${Date.now()}`;
    return Law.create({ ...data, slug });
  }

  async updateLaw(id, data) {
    const law = await Law.findByPk(id);
    if (!law) throw new Error('Law not found.');
    return law.update(data);
  }

  async deleteLaw(id) {
    const law = await Law.findByPk(id);
    if (!law) throw new Error('Law not found.');
    await law.destroy();
    return { success: true };
  }
}

Object.assign(LawService.prototype, lawDetail);

module.exports = new LawService();
