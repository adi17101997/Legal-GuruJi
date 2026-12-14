const { searchWebContext, generateWithConfiguredLLM } = require('../../utils/aiProvider.util');

async function buildAiWebStudyGuide(article) {
  const topicQuery = `${article.title} ${article.law?.short_name || article.category?.name || 'Indian Law'}`.trim();
  const webResult = await searchWebContext(topicQuery);

  const systemPrompt = `You are LegalGuruji AI, an Indian law professor. Given a syllabus module title, statutory reference, and live web context, produce concise, high-yield study notes for law students and citizens in India:
1. Key Statutory Provisions & Sections (with BNS/BNSS/BSA 2023 updates where relevant)
2. Core Legal Principles & Landmark Judgments
3. Exam / Practical Takeaways (3-4 bullet points)`;

  const userPrompt = [
    `MODULE TITLE: ${article.title}`,
    `CATEGORY: ${article.category?.name || 'Indian Law'}`,
    article.law ? `PRIMARY STATUTE: ${article.law.title} (${article.law.short_name || ''})` : '',
    `MODULE EXCERPT: ${article.excerpt}`,
    webResult.summary ? `LIVE WEB CONTEXT:\n${webResult.summary}` : '',
  ].filter(Boolean).join('\n\n');

  const llmResult = await generateWithConfiguredLLM(systemPrompt, userPrompt);

  return {
    article_id: article.id,
    slug: article.slug,
    provider: llmResult?.provider || (webResult.summary ? 'web+local' : 'local'),
    ai_notes:
      llmResult?.text ||
      webResult.summary ||
      `Structured study notes for "${article.title}" are loaded from the LegalGuruji curriculum database. Set OPENAI_API_KEY or GEMINI_API_KEY in backend/.env to enable live ChatGPT/Gemini commentary.`,
    web_sources: webResult.sources || [],
  };
}

module.exports = { buildAiWebStudyGuide };
