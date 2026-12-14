const { Jurisdiction, LegalCategory, CourtOrTribunal } = require('../models');
const cache = require('../config/cache');
const { validateStatutoryPackage } = require('./validator');
const { upsertLaws } = require('./upsertLaws.helper');
const { upsertCrosswalks, upsertJudgments, upsertChecklists } = require('./upsertMetadata.helper');

async function upsertStatutoryPackage(pkg, sourceName = 'package') {
  const { valid, errors } = validateStatutoryPackage(pkg, sourceName);
  if (!valid) throw new Error(`Validation failed:\n${errors.join('\n')}`);

  const stats = { jurisdictions: 0, categories: 0, courts: 0, laws: 0, sections: 0, crosswalks: 0, judgments: 0, checklists: 0 };

  for (const j of pkg.jurisdictions || []) {
    await Jurisdiction.upsert(j);
    stats.jurisdictions++;
  }
  for (const cat of pkg.categories || []) {
    const existing = await LegalCategory.findOne({ where: { slug: cat.slug } });
    if (existing) await existing.update(cat); else await LegalCategory.create(cat);
    stats.categories++;
  }

  const allJurisdictions = await Jurisdiction.findAll();
  const jurMap = Object.fromEntries(allJurisdictions.map((j) => [j.code, j.id]));
  const allCategories = await LegalCategory.findAll();
  const catMap = Object.fromEntries(allCategories.map((c) => [c.slug, c.id]));

  for (const court of pkg.courts || []) {
    const payload = { ...court, jurisdiction_id: court.jurisdiction_code ? jurMap[court.jurisdiction_code] || null : null };
    delete payload.jurisdiction_code;
    const existing = await CourtOrTribunal.findOne({ where: { short_code: court.short_code } });
    if (existing) await existing.update(payload); else await CourtOrTribunal.create(payload);
    stats.courts++;
  }

  if (Array.isArray(pkg.laws)) await upsertLaws(pkg.laws, { jurMap, catMap, allCategories }, stats);
  if (Array.isArray(pkg.crosswalks)) await upsertCrosswalks(pkg.crosswalks, stats);
  if (Array.isArray(pkg.judgments)) await upsertJudgments(pkg.judgments, stats);
  if (Array.isArray(pkg.checklists)) await upsertChecklists(pkg.checklists, catMap, stats);

  await cache.invalidatePrefix('laws:');
  await cache.invalidatePrefix('search:');
  return stats;
}

module.exports = { upsertStatutoryPackage };
