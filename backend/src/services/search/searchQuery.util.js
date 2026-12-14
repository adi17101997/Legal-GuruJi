const { Op } = require('sequelize');
const { Law, Section, LegalCategory } = require('../../models');

const SHORTCUT_ALIASES = {
  BNS: 'BNS 2023', BNSS: 'BNSS 2023', BSA: 'BSA 2023', IPC: 'IPC 1860',
  CRPC: 'CrPC 1973', IEA: 'IEA 1872', CPC: 'CPC 1908', NI: 'NI Act 1881',
  ART: 'Constitution of India', ARTICLE: 'Constitution of India',
  CONSTITUTION: 'Constitution of India', COI: 'Constitution of India',
  IT: 'IT Act 2000', DPDP: 'DPDP Act 2023', RTI: 'RTI Act 2005',
  POSH: 'POSH Act 2013', IBC: 'IBC 2016', RERA: 'RERA 2016', CPA: 'CPA 2019',
};

function parseSectionOrArticleQuery(raw = '') {
  const q = String(raw || '').trim().replace(/\s+/g, ' ');
  if (!q) return null;

  let m = q.match(/^([A-Za-z]+)\.?\s+(?:(?:sec(?:tion)?|art(?:icle)?|act)\.?\s+)?(\d+[A-Za-z]?)$/i);
  if (m) {
    const alias = SHORTCUT_ALIASES[m[1].toUpperCase()];
    if (alias) return { lawFilter: alias, sectionNumber: m[2] };
    if (/^(sec|section|art|article)$/i.test(m[1])) {
      return { lawFilter: /^art/i.test(m[1]) ? 'Constitution of India' : null, sectionNumber: m[2] };
    }
  }

  m = q.match(/^(?:(?:sec(?:tion)?|art(?:icle)?)\.?\s+)?(\d+[A-Za-z]?)\s+(?:of\s+)?([A-Za-z]+)$/i);
  if (m) {
    const alias = SHORTCUT_ALIASES[m[2].toUpperCase()];
    if (alias) return { lawFilter: alias, sectionNumber: m[1] };
  }

  m = q.match(/^(\d+[A-Za-z]?)$/);
  return m ? { lawFilter: null, sectionNumber: m[1] } : null;
}

async function findShortcutSections(q, { withCategory = false, limit = 12 } = {}) {
  const parsedRef = parseSectionOrArticleQuery(q);
  if (!parsedRef) return [];

  const lawWhere = parsedRef.lawFilter
    ? { [Op.or]: [{ short_name: { [Op.like]: `%${parsedRef.lawFilter}%` } }, { title: { [Op.like]: `%${parsedRef.lawFilter}%` } }] }
    : undefined;

  const lawInclude = {
    model: Law,
    as: 'law',
    ...(lawWhere ? { where: lawWhere } : {}),
    attributes: withCategory ? ['id', 'title', 'short_name', 'slug', 'status'] : ['id', 'title', 'short_name', 'slug'],
    ...(withCategory ? { include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }] } : {}),
  };

  return Section.findAll({
    where: { section_number: { [Op.like]: `${parsedRef.sectionNumber}%` } },
    include: [lawInclude],
    limit,
  });
}

module.exports = { SHORTCUT_ALIASES, parseSectionOrArticleQuery, findShortcutSections };
