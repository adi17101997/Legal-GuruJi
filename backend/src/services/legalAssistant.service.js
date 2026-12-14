const { Op } = require('sequelize');
const { LegalCategory, Law, Section, Advocate, User, LegalChecklistTemplate } = require('../models');
const { searchWebContext, generateWithConfiguredLLM } = require('../utils/aiProvider.util');
const { DOMAIN_RULES, FALLBACK_RULE } = require('./legalAssistant/domainRules');

const scoreRules = (lower) =>
  DOMAIN_RULES.map((rule) => {
    let score = 0;
    const matchedTerms = [];
    for (const [kw, weight] of rule.keywords) {
      if (lower.includes(kw)) {
        score += weight;
        matchedTerms.push(kw);
      }
    }
    return { rule, score, matchedTerms };
  }).sort((a, b) => b.score - a.score);

const formatLocalReply = (analysis, webResult) => {
  const catName = analysis.classification.primary_category.name;
  const secondary = analysis.classification.secondary_categories.map((c) => c.name);
  const parts = [
    `Based on what you shared, your issue primarily falls under **${catName}** (${analysis.classification.confidence_percent}% match)${
      secondary.length ? `, with overlap in **${secondary.join(', ')}**` : ''
    }.`,
    '',
    `**What the Law Says (in Simple Words):**\n${analysis.layman_explanation}`,
    '',
    `**Recommended Plan of Action:**\n${analysis.plan_of_action.map((step, i) => `${i + 1}. ${step}`).join('\n')}`,
    '',
    `**Key Documents to Keep Ready:** ${analysis.required_documents.join(', ')}.`,
  ];
  if (webResult.summary) parts.push('', `**Live Web Knowledge Lookup:**\n${webResult.summary}`);
  if (webResult.sources.length > 0) {
    parts.push('', `**Web References:**\n${webResult.sources.map((s) => `• ${s.title}: ${s.url}`).join('\n')}`);
  }
  return parts.join('\n');
};

class LegalAssistantService {
  async classifyIssue(problemText = '') {
    const text = String(problemText || '').trim();
    const lower = text.toLowerCase();
    if (!text || text.length < 5) {
      throw new Error('Please describe your legal issue in a few words so we can classify it.');
    }

    const scored = scoreRules(lower);
    const best = scored[0];
    const hasMatch = best && best.score > 0;
    const primarySlug = hasMatch ? best.rule.slug : 'civil-procedure';
    const secondarySlugs = scored.slice(1, 3).filter((s) => s.score >= 3).map((s) => s.rule.slug);

    const allCategories = await LegalCategory.findAll({
      where: { is_active: true },
      attributes: ['id', 'name', 'slug', 'description'],
    });
    const catBySlug = Object.fromEntries(allCategories.map((c) => [c.slug, c]));
    const primaryCategory = catBySlug[primarySlug] || allCategories[0] || { name: 'Civil Procedure & Litigation', slug: 'civil-procedure' };
    const secondaryCategories = secondarySlugs.map((slug) => catBySlug[slug]).filter(Boolean);

    const advocates = await Advocate.findAll({
      where: { is_available: true },
      include: [{ model: User, as: 'user', attributes: ['id', 'full_name', 'email', 'avatar_url'] }],
      limit: 4,
    });
    const matchingAdvocates = advocates
      .filter((adv) => {
        const areas = Array.isArray(adv.practice_areas) ? adv.practice_areas.join(' ').toLowerCase() : '';
        return areas.includes(primaryCategory.name.split(' ')[0].toLowerCase()) || areas.length > 0;
      })
      .slice(0, 3)
      .map((adv) => ({
        id: adv.id,
        name: adv.user?.full_name || 'Registered Advocate',
        city: adv.city,
        state: adv.state,
        experience_years: adv.experience_years,
        consultation_fee: adv.consultation_fee,
        practice_areas: adv.practice_areas,
      }));

    const dbLaws = primaryCategory.id
      ? await Law.findAll({
          where: { legal_category_id: primaryCategory.id, is_active: true },
          attributes: ['id', 'title', 'short_name', 'slug', 'year', 'status'],
          limit: 5,
        })
      : [];

    const searchTokens = lower.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 4).slice(0, 3);
    const relatedSections = searchTokens.length
      ? await Section.findAll({
          where: {
            [Op.or]: searchTokens.map((tok) => ({
              [Op.or]: [{ title: { [Op.like]: `%${tok}%` } }, { layman_explanation: { [Op.like]: `%${tok}%` } }],
            })),
          },
          include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'slug'] }],
          attributes: ['id', 'section_number', 'title', 'layman_explanation'],
          limit: 4,
        })
      : [];

    const checklist = primaryCategory.id
      ? await LegalChecklistTemplate.findOne({ where: { legal_category_id: primaryCategory.id, is_active: true } })
      : null;

    const ruleData = hasMatch ? best.rule : FALLBACK_RULE;
    return {
      query: text,
      classification: {
        primary_category: primaryCategory,
        secondary_categories: secondaryCategories,
        confidence_percent: hasMatch ? Math.min(98, 62 + best.score * 5) : 55,
        matched_signals: hasMatch ? best.matchedTerms : [],
      },
      layman_explanation: ruleData.laymanSummary,
      applicable_laws: dbLaws.length ? dbLaws.map((l) => ({ id: l.id, title: l.title, short_name: l.short_name, status: l.status })) : ruleData.laws.map((t) => ({ title: t })),
      related_sections: relatedSections,
      plan_of_action: checklist?.steps?.length ? checklist.steps.map((s) => `${s.title}: ${s.detail}`) : ruleData.planOfAction,
      required_documents: checklist?.required_documents?.length ? checklist.required_documents : ruleData.documents,
      recommended_advocates: matchingAdvocates,
      disclaimer: 'This AI-assisted legal classification and layman guide is for general legal awareness under Indian law and does not constitute formal legal advice.',
    };
  }

  async chat(message = '') {
    const [analysis, webResult] = await Promise.all([this.classifyIssue(message), searchWebContext(message)]);
    const lawsText = (analysis.applicable_laws || []).map((l) => l.short_name || l.title).filter(Boolean).join(', ');
    const systemPrompt = 'You are LegalGuruji AI, a helpful Indian legal assistant. Answer the user\'s question clearly in plain English using Indian law (including BNS/BNSS/BSA 2023 where relevant), the provided legal classification, and any live web context. Be accurate, structured, and concise. End with a one-line note that this is general legal information, not formal legal advice.';
    const userPrompt = [
      `USER QUESTION: ${message}`,
      `PRIMARY LEGAL CATEGORY: ${analysis.classification.primary_category.name} (${analysis.classification.confidence_percent}% match)`,
      lawsText ? `APPLICABLE LAWS: ${lawsText}` : '',
      `LOCAL SUMMARY: ${analysis.layman_explanation}`,
      webResult.summary ? `LIVE WEB CONTEXT:\n${webResult.summary}` : '',
    ].filter(Boolean).join('\n\n');

    const llmResult = await generateWithConfiguredLLM(systemPrompt, userPrompt);
    if (llmResult?.text) {
      return { reply: llmResult.text, provider: llmResult.provider, web_sources: webResult.sources, analysis };
    }
    return { reply: formatLocalReply(analysis, webResult), provider: webResult.summary ? 'web+local' : 'local', web_sources: webResult.sources, analysis };
  }
}

module.exports = new LegalAssistantService();
