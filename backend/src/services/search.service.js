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
  COI: 'Constitution of India',
  IT: 'IT Act 2000',
  DPDP: 'DPDP Act 2023',
  RTI: 'RTI Act 2005',
  POSH: 'POSH Act 2013',
  IBC: 'IBC 2016',
  RERA: 'RERA 2016',
  CPA: 'CPA 2019',
};

/**
 * Parses flexible article/section queries such as:
 * "BNS 103", "BNS Sec 103", "Section 103 BNS", "Art. 21", "Article 21A", "Section 302", "138"
 */
function parseSectionOrArticleQuery(raw = '') {
  const q = String(raw || '').trim().replace(/\s+/g, ' ');
  if (!q) return null;

  // 1. "<ACT> [Sec/Section/Art/Article/Act] <NUM>" (e.g. "BNS 103", "BNS Sec 103", "NI Act 138", "Art. 21")
  let m = q.match(/^([A-Za-z]+)\.?\s+(?:(?:sec(?:tion)?|art(?:icle)?|act)\.?\s+)?(\d+[A-Za-z]?)$/i);
  if (m) {
    const alias = SHORTCUT_ALIASES[m[1].toUpperCase()];
    if (alias) {
      return { lawFilter: alias, sectionNumber: m[2] };
    }
    if (/^(sec|section|art|article)$/i.test(m[1])) {
      return {
        lawFilter: /^art/i.test(m[1]) ? 'Constitution of India' : null,
        sectionNumber: m[2],
      };
    }
  }

  // 2. "[Sec/Section/Art/Article] <NUM> [of] <ACT>" (e.g. "Section 103 BNS", "Article 21 Constitution")
  m = q.match(/^(?:(?:sec(?:tion)?|art(?:icle)?)\.?\s+)?(\d+[A-Za-z]?)\s+(?:of\s+)?([A-Za-z]+)$/i);
  if (m) {
    const alias = SHORTCUT_ALIASES[m[2].toUpperCase()];
    if (alias) {
      return { lawFilter: alias, sectionNumber: m[1] };
    }
  }

  // 3. Standalone section/article number (e.g. "103", "21A", "138")
  m = q.match(/^(\d+[A-Za-z]?)$/);
  if (m) {
    return { lawFilter: null, sectionNumber: m[1] };
  }

  return null;
}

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

    // Detect section/article shortcut like "BNS 103", "Art. 21", "Section 138 NI"
    const parsedRef = parseSectionOrArticleQuery(q);
    let shortcutSections = [];
    if (parsedRef && (typeFilter === 'ALL' || typeFilter === 'SECTIONS')) {
      const lawWhere = parsedRef.lawFilter
        ? {
            [Op.or]: [
              { short_name: { [Op.like]: `%${parsedRef.lawFilter}%` } },
              { title: { [Op.like]: `%${parsedRef.lawFilter}%` } },
            ],
          }
        : undefined;

      shortcutSections = await Section.findAll({
        where: { section_number: { [Op.like]: `${parsedRef.sectionNumber}%` } },
        include: [
          {
            model: Law,
            as: 'law',
            ...(lawWhere ? { where: lawWhere } : {}),
            attributes: ['id', 'title', 'short_name', 'slug', 'status'],
            include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
          },
        ],
        limit: 12,
      });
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

  /**
   * Fast autocomplete suggestions for Navbar & Legal Search bar
   */
  async getSuggestions(rawQuery = '') {
    const q = String(rawQuery || '').trim();
    if (!q || q.length < 2) {
      return [];
    }

    const cacheKey = `search:suggest:${q.toLowerCase()}`;
    const cached = await cache.get(cacheKey);
    if (cached) return cached;

    const s = `%${q}%`;
    const suggestions = [];

    // 1. Section / Article shortcut match (e.g. "BNS 103", "Art. 21", "Section 138 NI")
    const parsedRef = parseSectionOrArticleQuery(q);
    if (parsedRef) {
      const lawWhere = parsedRef.lawFilter
        ? {
            [Op.or]: [
              { short_name: { [Op.like]: `%${parsedRef.lawFilter}%` } },
              { title: { [Op.like]: `%${parsedRef.lawFilter}%` } },
            ],
          }
        : undefined;

      const shortcutSections = await Section.findAll({
        where: { section_number: { [Op.like]: `${parsedRef.sectionNumber}%` } },
        include: [
          {
            model: Law,
            as: 'law',
            ...(lawWhere ? { where: lawWhere } : {}),
            attributes: ['id', 'title', 'short_name', 'slug'],
          },
        ],
        limit: 6,
      });
      shortcutSections.forEach((sec) => {
        suggestions.push({
          type: /constitution/i.test(sec.law?.title || '') ? 'ARTICLE' : 'SECTION',
          id: sec.id,
          label: `${sec.law?.short_name || sec.law?.title || 'Law'} ${
            /constitution/i.test(sec.law?.title || '') ? 'Art.' : 'Sec.'
          } ${sec.section_number} — ${sec.title}`,
          sublabel: sec.law?.title || 'Direct Provision Match',
          url: `/sections/${sec.id}`,
        });
      });
    }

    // 2. Laws
    const laws = await Law.findAll({
      where: {
        is_active: true,
        [Op.or]: [
          { title: { [Op.like]: s } },
          { short_name: { [Op.like]: s } },
          { act_number: { [Op.like]: s } },
        ],
      },
      attributes: ['id', 'title', 'short_name', 'year', 'status'],
      limit: 5,
    });
    laws.forEach((law) => {
      suggestions.push({
        type: 'LAW',
        id: law.id,
        label: law.title,
        sublabel: `${law.short_name || 'Act'} (${law.year}) • ${law.status}`,
        url: `/laws/${law.id}`,
      });
    });

    // 3. Sections
    const sections = await Section.findAll({
      where: {
        [Op.or]: [
          { section_number: { [Op.like]: s } },
          { title: { [Op.like]: s } },
        ],
      },
      include: [{ model: Law, as: 'law', attributes: ['id', 'short_name'] }],
      attributes: ['id', 'section_number', 'title'],
      limit: 5,
    });
    sections.forEach((sec) => {
      if (!suggestions.some((item) => item.type === 'SECTION' && item.id === sec.id)) {
        suggestions.push({
          type: 'SECTION',
          id: sec.id,
          label: `${sec.law?.short_name || 'Act'} Sec ${sec.section_number}: ${sec.title}`,
          sublabel: 'Statutory Provision',
          url: `/sections/${sec.id}`,
        });
      }
    });

    // 4. Categories
    const categories = await LegalCategory.findAll({
      where: { is_active: true, name: { [Op.like]: s } },
      attributes: ['id', 'name', 'slug'],
      limit: 3,
    });
    categories.forEach((cat) => {
      suggestions.push({
        type: 'CATEGORY',
        id: cat.id,
        label: cat.name,
        sublabel: 'Legal Domain Category',
        url: `/categories/${cat.slug}`,
      });
    });

    // 5. Landmark Judgments
    const judgments = await LandmarkJudgment.findAll({
      where: { case_title: { [Op.like]: s } },
      attributes: ['id', 'case_title', 'scc_air_citation', 'neutral_citation'],
      limit: 3,
    });
    judgments.forEach((j) => {
      suggestions.push({
        type: 'JUDGMENT',
        id: j.id,
        label: j.case_title,
        sublabel: j.scc_air_citation || j.neutral_citation || 'Landmark Judgment',
        url: `/search?search=${encodeURIComponent(j.case_title)}`,
      });
    });

    const trimmed = suggestions.slice(0, 12);
    await cache.set(cacheKey, trimmed, 120);
    return trimmed;
  }
}

module.exports = new SearchService();
