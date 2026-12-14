const { Op } = require('sequelize');
const {
  Law,
  Chapter,
  Section,
  LegalCategory,
  LegalArticle,
  Jurisdiction,
  LawAmendment,
} = require('../models');
const cache = require('../config/cache');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

class LawService {
  /**
   * Get all active laws with category, jurisdiction & section counts
   */
  async getAllLaws(query = {}) {
    const cacheKey = `laws:list:${JSON.stringify(query)}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const { page, size, limit, offset } = parsePagination(query, 10);

    const where = { is_active: true };

    if (query.category_id) {
      where.legal_category_id = query.category_id;
    }
    if (query.law_type) {
      where.law_type = query.law_type;
    }
    if (query.status) {
      where.status = query.status;
    }
    if (query.seventh_schedule_list) {
      where.seventh_schedule_list = query.seventh_schedule_list;
    }
    if (query.jurisdiction) {
      where.jurisdiction = query.jurisdiction;
    }
    if (query.is_featured === 'true') {
      where.is_featured = true;
    }

    if (query.letter && /^[A-Za-z]$/.test(query.letter.trim())) {
      const ch = query.letter.trim();
      where[Op.or] = [
        { short_name: { [Op.like]: `${ch}%` } },
        { title: { [Op.like]: `The ${ch}%` } },
        { title: { [Op.like]: `${ch}%` } },
      ];
    }

    if (query.search) {
      const s = `%${query.search}%`;
      where[Op.or] = [
        { title: { [Op.like]: s } },
        { short_name: { [Op.like]: s } },
        { hindi_title: { [Op.like]: s } },
        { description: { [Op.like]: s } },
        { act_number: { [Op.like]: s } },
      ];
    }

    const { count, rows } = await Law.findAndCountAll({
      where,
      include: [
        {
          model: LegalCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug'],
        },
        {
          model: Jurisdiction,
          as: 'jurisdictionRef',
          attributes: ['id', 'code', 'name', 'type'],
          required: false,
        },
        {
          model: Section,
          as: 'sections',
          attributes: ['id'],
        },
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

  /**
   * Get full Law details with chapters, sections, amendments & subordinate legislation
   */
  async getLawByIdOrSlug(identifier) {
    const cacheKey = `laws:detail:${identifier}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const isNum = !isNaN(identifier);
    const where = isNum ? { id: identifier } : { slug: identifier };

    const law = await Law.findOne({
      where,
      include: [
        {
          model: LegalCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug'],
        },
        {
          model: Jurisdiction,
          as: 'jurisdictionRef',
          attributes: ['id', 'code', 'name', 'type', 'high_court_name'],
          required: false,
        },
        {
          model: LawAmendment,
          as: 'amendments',
          required: false,
        },
        {
          model: Law,
          as: 'subordinateLegislation',
          attributes: ['id', 'title', 'short_name', 'slug', 'law_type', 'year'],
          required: false,
        },
        {
          model: Chapter,
          as: 'chapters',
          include: [
            {
              model: Section,
              as: 'sections',
              order: [['sort_key', 'ASC'], ['order_index', 'ASC']],
            },
          ],
          order: [['order_index', 'ASC']],
        },
        {
          model: Section,
          as: 'sections',
          where: { chapter_id: null },
          required: false,
          order: [['sort_key', 'ASC'], ['order_index', 'ASC']],
        },
        {
          model: LegalArticle,
          as: 'articles',
          where: { status: 'PUBLISHED' },
          required: false,
          attributes: ['id', 'title', 'slug', 'excerpt', 'read_time_minutes', 'published_at'],
        },
      ],
    });

    if (!law) {
      throw new Error('Law / Statutory Act not found.');
    }

    const plain = law.toJSON();
    await cache.set(cacheKey, plain, 300);
    return plain;
  }

  /**
   * Tier 2 Lazy API: Lightweight Table of Contents (Chapter titles + Section stubs only)
   */
  async getLawToc(identifier) {
    const cacheKey = `laws:toc:${identifier}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const isNum = !isNaN(identifier);
    const where = isNum ? { id: identifier } : { slug: identifier };

    const law = await Law.findOne({
      where,
      attributes: [
        'id',
        'title',
        'short_name',
        'hindi_title',
        'slug',
        'year',
        'act_number',
        'law_type',
        'status',
        'jurisdiction',
        'description',
      ],
      include: [
        {
          model: LegalCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug'],
        },
        {
          model: Chapter,
          as: 'chapters',
          attributes: ['id', 'chapter_number', 'chapter_type', 'title', 'order_index'],
          include: [
            {
              model: Section,
              as: 'sections',
              attributes: ['id', 'content_type', 'section_number', 'title', 'sort_key', 'order_index'],
              order: [['sort_key', 'ASC'], ['order_index', 'ASC']],
            },
          ],
          order: [['order_index', 'ASC']],
        },
        {
          model: Section,
          as: 'sections',
          where: { chapter_id: null },
          required: false,
          attributes: ['id', 'content_type', 'section_number', 'title', 'sort_key', 'order_index'],
          order: [['sort_key', 'ASC'], ['order_index', 'ASC']],
        },
      ],
    });

    if (!law) {
      throw new Error('Law / Statutory Act not found.');
    }

    const plain = law.toJSON();
    await cache.set(cacheKey, plain, 300);
    return plain;
  }

  /**
   * Admin: Create New Law / Act
   */
  async createLaw(data) {
    let slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const existing = await Law.findOne({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    const law = await Law.create({
      ...data,
      slug,
    });
    return law;
  }

  async updateLaw(id, data) {
    const law = await Law.findByPk(id);
    if (!law) throw new Error('Law not found.');

    await law.update(data);
    return law;
  }

  async deleteLaw(id) {
    const law = await Law.findByPk(id);
    if (!law) throw new Error('Law not found.');
    await law.destroy();
    return { success: true };
  }
}

module.exports = new LawService();
