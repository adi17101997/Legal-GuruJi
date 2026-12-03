const { Op } = require('sequelize');
const { Law, Section } = require('../models');
const legalAssistantService = require('./legalAssistant.service');
const { searchWebContext, generateWithConfiguredLLM } = require('../utils/aiProvider.util');

const SYSTEM_PROMPT = `
You are LegalGuruji AI, an Indian legal information assistant.
Rules:
1. Base statutory answers on the provided Indian bare-act context and live web context.
2. Always cite the exact Act Name, Year, and Section/Article number.
3. If an old law (IPC, CrPC, IEA) is mentioned, also note its BNS/BNSS/BSA 2023 equivalent if present in context.
4. Explain in clear plain language, followed by procedural flags (Cognizable/Bailable/Punishment) when applicable.
5. Never invent section numbers. If the provided context lacks the answer, state that clearly.
6. End with a one-line disclaimer that this is legal information, not formal legal advice.
`;

/**
 * Grounded Hybrid-RAG Legal Assistant:
 * 1. Retrieves exact Law & Section rows from Sequelize
 * 2. Calls Gemini via @google/genai (or falls back to local grounded classifier if no API key)
 */
async function askLegalAssistant(userQuery, sectionId = null) {
  let matchedSections = [];

  if (sectionId) {
    const exact = await Section.findByPk(sectionId, {
      include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'title', 'year', 'status'] }],
    });
    if (exact) matchedSections = [exact];
  } else {
    const tokens = String(userQuery || '')
      .trim()
      .split(/\s+/)
      .filter((t) => t.length >= 2)
      .slice(0, 4);

    const orClauses = [
      { title: { [Op.like]: `%${userQuery}%` } },
      { section_number: { [Op.like]: `%${userQuery}%` } },
      { statutory_text: { [Op.like]: `%${userQuery}%` } },
      ...tokens.map((tok) => ({
        [Op.or]: [
          { title: { [Op.like]: `%${tok}%` } },
          { section_number: { [Op.like]: `%${tok}%` } },
        ],
      })),
    ];

    matchedSections = await Section.findAll({
      where: { [Op.or]: orClauses },
      include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'title', 'year', 'status'] }],
      limit: 6,
    });
  }

  const contextBlock = matchedSections.length
    ? matchedSections
        .map(
          (s) =>
            `[${s.law?.short_name || s.law?.title} (${s.law?.year}) | Status: ${s.law?.status} | Section ${s.section_number}: ${s.title}]\n` +
            `Bare Text: ${s.statutory_text}\n` +
            `Punishment/Remedy: ${s.punishment_or_remedy || 'N/A'}\n` +
            `Flags: Cognizable=${s.is_cognizable}, Bailable=${s.is_bailable}, Compoundable=${s.is_compoundable}`
        )
        .join('\n---\n')
    : 'No direct section matched in local DB. Answer cautiously and flag that bare text should be verified.';

  const webResult = matchedSections.length < 2 ? await searchWebContext(userQuery) : { summary: '', sources: [] };
  const llmUserPrompt = [
    `STATUTORY CONTEXT:\n${contextBlock}`,
    webResult.summary ? `LIVE WEB CONTEXT:\n${webResult.summary}` : '',
    `USER QUESTION:\n${userQuery}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  const llmResult = await generateWithConfiguredLLM(SYSTEM_PROMPT, llmUserPrompt);
  let answerText = '';

  if (llmResult?.text) {
    answerText = llmResult.text;
  } else {
    // Graceful grounded fallback when OPENAI_API_KEY / GEMINI_API_KEY is not configured locally
    const fallback = await legalAssistantService.chat(userQuery);
    const bareExcerpts = matchedSections.length
      ? `\n\n**Matched Statutory Provisions in Database:**\n` +
        matchedSections
          .map(
            (s) =>
              `• **${s.law?.short_name || s.law?.title} Sec. ${s.section_number} (${s.title})**: ${
                s.layman_explanation || s.statutory_text?.slice(0, 220)
              }`
          )
          .join('\n')
      : '';
    answerText = `${fallback.reply}${bareExcerpts}\n\n_Note: Running in web+local grounded mode (set OPENAI_API_KEY or GEMINI_API_KEY in backend/.env to enable full ChatGPT/Gemini generation). This is legal information, not formal legal advice._`;
  }

  return {
    answer: answerText,
    grounded_with_llm: Boolean(llmResult?.text),
    provider: llmResult?.provider || 'web+local',
    web_sources: webResult.sources,
    citations: matchedSections.map((s) => ({
      sectionId: s.id,
      lawId: s.law?.id,
      lawTitle: s.law?.short_name || s.law?.title,
      sectionNumber: s.section_number,
      title: s.title,
    })),
  };
}

module.exports = { askLegalAssistant };
