const {
  Law,
  Section,
  SectionCrossReference,
  CourtOrTribunal,
  LandmarkJudgment,
  SectionJudgmentMap,
  LegalChecklistTemplate,
} = require('../models');

async function upsertCrosswalks(crosswalks, stats) {
  for (const cw of crosswalks) {
    const [sourceLaw, targetLaw] = await Promise.all([
      Law.findOne({ where: { slug: cw.source_law_slug } }),
      Law.findOne({ where: { slug: cw.target_law_slug } }),
    ]);
    if (!sourceLaw || !targetLaw) continue;

    const [sourceSec, targetSec] = await Promise.all([
      Section.findOne({ where: { law_id: sourceLaw.id, section_number: String(cw.source_section) } }),
      Section.findOne({ where: { law_id: targetLaw.id, section_number: String(cw.target_section) } }),
    ]);
    if (!sourceSec || !targetSec) continue;

    const existingRef = await SectionCrossReference.findOne({
      where: { source_section_id: sourceSec.id, target_section_id: targetSec.id, relation_type: cw.relation_type || 'REPLACED_BY' },
    });
    if (!existingRef) {
      await SectionCrossReference.create({
        source_section_id: sourceSec.id, target_section_id: targetSec.id,
        relation_type: cw.relation_type || 'REPLACED_BY', notes: cw.notes || null,
      });
    }
    stats.crosswalks++;
  }
}

async function upsertJudgments(judgments, stats) {
  const courts = await CourtOrTribunal.findAll();
  const courtMap = Object.fromEntries(courts.map((c) => [c.short_code, c.id]));

  for (const j of judgments) {
    const payload = {
      case_title: j.case_title, slug: j.slug, neutral_citation: j.neutral_citation || null,
      scc_air_citation: j.scc_air_citation || null,
      court_id: j.court_code ? courtMap[j.court_code] || null : courtMap['SCI'] || null,
      bench_strength: j.bench_strength || null, judgment_date: j.judgment_date || null,
      ratio_decidendi: j.ratio_decidendi, layman_takeaway: j.layman_takeaway, status: j.status || 'GOOD_LAW',
    };
    let judgment = await LandmarkJudgment.findOne({ where: { slug: j.slug } });
    judgment = judgment ? await judgment.update(payload) : await LandmarkJudgment.create(payload);
    stats.judgments++;

    for (const ms of j.mapped_sections || []) {
      const law = await Law.findOne({ where: { slug: ms.law_slug } });
      if (!law) continue;
      const sec = await Section.findOne({ where: { law_id: law.id, section_number: String(ms.section_number) } });
      if (!sec) continue;
      await SectionJudgmentMap.findOrCreate({
        where: { section_id: sec.id, judgment_id: judgment.id },
        defaults: { relevance_note: ms.relevance_note || null },
      });
    }
  }
}

async function upsertChecklists(checklists, catMap, stats) {
  for (const cl of checklists) {
    const payload = { ...cl, legal_category_id: cl.category_slug ? catMap[cl.category_slug] || null : null };
    delete payload.category_slug;
    const existing = await LegalChecklistTemplate.findOne({ where: { slug: cl.slug } });
    if (existing) await existing.update(payload); else await LegalChecklistTemplate.create(payload);
    stats.checklists++;
  }
}

module.exports = { upsertCrosswalks, upsertJudgments, upsertChecklists };
