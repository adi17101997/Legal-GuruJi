const { Op } = require('sequelize');
const {
  Law,
  Section,
  LegalArticle,
  LegalCategory,
  LandmarkJudgment,
  LegalChecklistTemplate,
} = require('../models');
const cache = require('../config/cache');

const SHORTCUT_ALIASES = {
  BNS: 'BNS 2023',
  BNSS: 'BNSS 2023',
  BSA: 'BSA 2023',
  IPC: 'IPC 1860',
  CRPC: 'CrPC 1973',
  IEA: 'IEA 1872',
  CPC: 'CPC 1908',
  NI: 'NI Act 1881',
  ART: 'Constitution of India',
  ARTICLE: 'Constitution of India',
  CONSTITUTION: 'Constitution of India',
  IT: 'IT Act 2000',
  DPDP: 'DPDP Act 2023',
  RTI: 'RTI Act 2005',
  POSH: 'POSH Act 2013',
  IBC: 'IBC 2016',
  RERA: 'RERA 2016',
  CPA: 'CPA 2019',
};

class SearchService {
  /**
   * Unified Global Legal Knowledge Search with section shortcuts (e.g. "BNS 103", "Art 21", "NI 138")
   */
  async globalSearch(query = {}) {
    const q = (query.q || '').trim();
    if (!q || q.length < 2) {
      return {
        query: q,
        total: 0,
        results: {
          laws: [],
          sections: [],
          articles: [],
          categories: [],
          judgments: [],
          checklists: [],
        },
      };
    }

    const cacheKey = `search:${q}:${query.type || 'ALL'}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const s = `%${q}%`;
    const typeFilter = query.type || 'ALL';

    let laws = [];
    let sections = [];
    let articles = [];
    let categories = [];
    let judgments = [];
    let checklists = [];

    // Detect section shortcut like "BNS 103", "Art 21", "NI 138"
    const shortcutMatch = q.match(/^([A-Za-z]+)\s+(\d+[A-Za-z]?)$/);
    let shortcutSections = [];
    if (shortcutMatch && (typeFilter === 'ALL' || typeFilter === 'SECTIONS')) {
      const prefix = shortcutMatch[1].toUpperCase();
      const secNum = shortcutMatch[2];
      const lawShort = SHORTCUT_ALIASES[prefix];
      if (lawShort) {
        shortcutSections = await Section.findAll({
          where: { section_number: { [Op.like]: `${secNum}%` } },
          include: [
            {
              model: Law,
              as: 'law',
              where: { short_name: { [Op.like]: `%${lawShort}%` } },
              attributes: ['id', 'title', 'short_name', 'slug', 'status'],
              include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
            },
          ],
          limit: 10,
        });
      }
    }

    if (typeFilter === 'ALL' || typeFilter === 'LAWS') {
      laws = await Law.findAll({
        where: {
          is_active: true,
          [Op.or]: [
            { title: { [Op.like]: s } },
            { short_name: { [Op.like]: s } },
            { hindi_title: { [Op.like]: s } },
            { description: { [Op.like]: s } },
            { act_number: { [Op.like]: s } },
          ],
        },
        include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
        limit: 12,
      });
    }

    if (typeFilter === 'ALL' || typeFilter === 'SECTIONS') {
      const textSections = await Section.findAll({
        where: {
          [Op.or]: [
            { section_number: { [Op.like]: s } },
            { title: { [Op.like]: s } },
            { hindi_title: { [Op.like]: s } },
            { statutory_text: { [Op.like]: s } },
            { layman_explanation: { [Op.like]: s } },
            { legal_meaning: { [Op.like]: s } },
            { practical_examples: { [Op.like]: s } },
          ],
        },
        include: [
          {
            model: Law,
            as: 'law',
            attributes: ['id', 'title', 'short_name', 'slug', 'status'],
            include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
          },
        ],
        limit: 20,
      });

      const seen = new Set(shortcutSections.map((sec) => sec.id));
      sections = [...shortcutSections, ...textSections.filter((sec) => !seen.has(sec.id))].slice(0, 20);
    }

    if (typeFilter === 'ALL' || typeFilter === 'ARTICLES') {
      articles = await LegalArticle.findAll({
        where: {
          status: 'PUBLISHED',
          [Op.or]: [
            { title: { [Op.like]: s } },
            { excerpt: { [Op.like]: s } },
            { content_markdown: { [Op.like]: s } },
          ],
        },
        include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
        limit: 10,
      });
    }

    if (typeFilter === 'ALL' || typeFilter === 'CATEGORIES') {
      categories = await LegalCategory.findAll({
        where: {
          is_active: true,
          [Op.or]: [{ name: { [Op.like]: s } }, { description: { [Op.like]: s } }],
        },
        limit: 8,
      });
    }

    if (typeFilter === 'ALL' || typeFilter === 'JUDGMENTS') {
      judgments = await LandmarkJudgment.findAll({
        where: {
          [Op.or]: [
            { case_title: { [Op.like]: s } },
            { neutral_citation: { [Op.like]: s } },
            { scc_air_citation: { [Op.like]: s } },
            { ratio_decidendi: { [Op.like]: s } },
            { layman_takeaway: { [Op.like]: s } },
          ],
        },
        limit: 10,
      });
    }

    if (typeFilter === 'ALL' || typeFilter === 'CHECKLISTS') {
      checklists = await LegalChecklistTemplate.findAll({
        where: {
          is_active: true,
          [Op.or]: [{ title: { [Op.like]: s } }, { summary: { [Op.like]: s } }],
        },
        limit: 6,
      });
    }

    const total =
      laws.length +
      sections.length +
      articles.length +
      categories.length +
      judgments.length +
      checklists.length;

    const response = {
      query: q,
      total,
      results: {
        laws,
        sections,
        articles,
        categories,
        judgments,
        checklists,
      },
    };

    await cache.set(cacheKey, response, 120);
    return response;
  }
}

module.exports = new SearchService();
