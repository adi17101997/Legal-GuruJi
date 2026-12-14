const { Op } = require('sequelize');
const { Law, Section, LegalArticle, LegalCategory, LandmarkJudgment, LegalChecklistTemplate } = require('../models');
const cache = require('../config/cache');
const { findShortcutSections } = require('./search/searchQuery.util');
const { getSuggestions } = require('./search/searchSuggest.service');

class SearchService {
  async globalSearch(query = {}) {
    const q = (query.q || '').trim();
    if (!q || q.length < 2) {
      return { query: q, total: 0, results: { laws: [], sections: [], articles: [], categories: [], judgments: [], checklists: [] } };
    }

    const cacheKey = `search:${q}:${query.type || 'ALL'}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const s = `%${q}%`;
    const typeFilter = query.type || 'ALL';
    const want = (t) => typeFilter === 'ALL' || typeFilter === t;

    let [laws, sections, articles, categories, judgments, checklists] = [[], [], [], [], [], []];

    if (want('LAWS')) {
      laws = await Law.findAll({
        where: { is_active: true, [Op.or]: [{ title: { [Op.like]: s } }, { short_name: { [Op.like]: s } }, { hindi_title: { [Op.like]: s } }, { description: { [Op.like]: s } }, { act_number: { [Op.like]: s } }] },
        include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
        limit: 12,
      });
    }

    if (want('SECTIONS')) {
      const [shortcutSections, textSections] = await Promise.all([
        findShortcutSections(q, { withCategory: true, limit: 12 }),
        Section.findAll({
          where: { [Op.or]: [{ section_number: { [Op.like]: s } }, { title: { [Op.like]: s } }, { hindi_title: { [Op.like]: s } }, { statutory_text: { [Op.like]: s } }, { layman_explanation: { [Op.like]: s } }, { legal_meaning: { [Op.like]: s } }, { practical_examples: { [Op.like]: s } }] },
          include: [{ model: Law, as: 'law', attributes: ['id', 'title', 'short_name', 'slug', 'status'], include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }] }],
          limit: 20,
        }),
      ]);
      const seen = new Set(shortcutSections.map((sec) => sec.id));
      sections = [...shortcutSections, ...textSections.filter((sec) => !seen.has(sec.id))].slice(0, 20);
    }

    if (want('ARTICLES')) {
      articles = await LegalArticle.findAll({
        where: { status: 'PUBLISHED', [Op.or]: [{ title: { [Op.like]: s } }, { excerpt: { [Op.like]: s } }, { content_markdown: { [Op.like]: s } }] },
        include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
        limit: 10,
      });
    }

    if (want('CATEGORIES')) {
      categories = await LegalCategory.findAll({
        where: { is_active: true, [Op.or]: [{ name: { [Op.like]: s } }, { description: { [Op.like]: s } }] },
        limit: 8,
      });
    }

    if (want('JUDGMENTS')) {
      judgments = await LandmarkJudgment.findAll({
        where: { [Op.or]: [{ case_title: { [Op.like]: s } }, { neutral_citation: { [Op.like]: s } }, { scc_air_citation: { [Op.like]: s } }, { ratio_decidendi: { [Op.like]: s } }, { layman_takeaway: { [Op.like]: s } }] },
        limit: 10,
      });
    }

    if (want('CHECKLISTS')) {
      checklists = await LegalChecklistTemplate.findAll({
        where: { is_active: true, [Op.or]: [{ title: { [Op.like]: s } }, { summary: { [Op.like]: s } }] },
        limit: 6,
      });
    }

    const total = laws.length + sections.length + articles.length + categories.length + judgments.length + checklists.length;
    const response = { query: q, total, results: { laws, sections, articles, categories, judgments, checklists } };
    await cache.set(cacheKey, response, 120);
    return response;
  }

  getSuggestions(rawQuery = '') {
    return getSuggestions(rawQuery);
  }
}

module.exports = new SearchService();
