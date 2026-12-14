const { Op } = require('sequelize');
const { Law, Section, LegalCategory, LandmarkJudgment } = require('../../models');
const cache = require('../../config/cache');
const { findShortcutSections } = require('./searchQuery.util');

async function getSuggestions(rawQuery = '') {
  const q = String(rawQuery || '').trim();
  if (!q || q.length < 2) return [];

  const cacheKey = `search:suggest:${q.toLowerCase()}`;
  const cached = await cache.get(cacheKey);
  if (cached) return cached;

  const s = `%${q}%`;
  const suggestions = [];

  const shortcutSections = await findShortcutSections(q, { limit: 6 });
  shortcutSections.forEach((sec) => {
    const isConst = /constitution/i.test(sec.law?.title || '');
    suggestions.push({
      type: isConst ? 'ARTICLE' : 'SECTION',
      id: sec.id,
      label: `${sec.law?.short_name || sec.law?.title || 'Law'} ${isConst ? 'Art.' : 'Sec.'} ${sec.section_number} — ${sec.title}`,
      sublabel: sec.law?.title || 'Direct Provision Match',
      url: `/sections/${sec.id}`,
    });
  });

  const [laws, sections, categories, judgments] = await Promise.all([
    Law.findAll({
      where: { is_active: true, [Op.or]: [{ title: { [Op.like]: s } }, { short_name: { [Op.like]: s } }, { act_number: { [Op.like]: s } }] },
      attributes: ['id', 'title', 'short_name', 'year', 'status'],
      limit: 5,
    }),
    Section.findAll({
      where: { [Op.or]: [{ section_number: { [Op.like]: s } }, { title: { [Op.like]: s } }] },
      include: [{ model: Law, as: 'law', attributes: ['id', 'short_name'] }],
      attributes: ['id', 'section_number', 'title'],
      limit: 5,
    }),
    LegalCategory.findAll({ where: { is_active: true, name: { [Op.like]: s } }, attributes: ['id', 'name', 'slug'], limit: 3 }),
    LandmarkJudgment.findAll({ where: { case_title: { [Op.like]: s } }, attributes: ['id', 'case_title', 'scc_air_citation', 'neutral_citation'], limit: 3 }),
  ]);

  laws.forEach((law) =>
    suggestions.push({ type: 'LAW', id: law.id, label: law.title, sublabel: `${law.short_name || 'Act'} (${law.year}) • ${law.status}`, url: `/laws/${law.id}` })
  );
  sections.forEach((sec) => {
    if (!suggestions.some((item) => item.type === 'SECTION' && item.id === sec.id)) {
      suggestions.push({ type: 'SECTION', id: sec.id, label: `${sec.law?.short_name || 'Act'} Sec ${sec.section_number}: ${sec.title}`, sublabel: 'Statutory Provision', url: `/sections/${sec.id}` });
    }
  });
  categories.forEach((cat) =>
    suggestions.push({ type: 'CATEGORY', id: cat.id, label: cat.name, sublabel: 'Legal Domain Category', url: `/categories/${cat.slug}` })
  );
  judgments.forEach((j) =>
    suggestions.push({ type: 'JUDGMENT', id: j.id, label: j.case_title, sublabel: j.scc_air_citation || j.neutral_citation || 'Landmark Judgment', url: `/search?search=${encodeURIComponent(j.case_title)}` })
  );

  const trimmed = suggestions.slice(0, 12);
  await cache.set(cacheKey, trimmed, 120);
  return trimmed;
}

module.exports = { getSuggestions };
