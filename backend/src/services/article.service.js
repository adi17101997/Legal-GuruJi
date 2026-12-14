const { Op } = require('sequelize');
const { LegalArticle, ArticleVersion, LegalCategory, Law, Section, User } = require('../models');
const { searchWebContext, generateWithConfiguredLLM } = require('../utils/aiProvider.util');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.util');

class ArticleService {
  /**
   * Get public published articles
   */
  async getArticles(query = {}) {
    const { page, size, limit, offset } = parsePagination(query, 10);

    const where = { status: 'PUBLISHED' };

    if (query.category_id) {
      where.legal_category_id = query.category_id;
    }

    if (query.law_id) {
      where.law_id = query.law_id;
    }

    if (query.search) {
      const s = `%${query.search}%`;
      where[Op.or] = [
        { title: { [Op.like]: s } },
        { excerpt: { [Op.like]: s } },
        { content_markdown: { [Op.like]: s } },
      ];
    }

    const { count, rows } = await LegalArticle.findAndCountAll({
      where,
      include: [
        {
          model: LegalCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug'],
        },
        {
          model: Law,
          as: 'law',
          attributes: ['id', 'title', 'short_name', 'slug'],
        },
        {
          model: User,
          as: 'author',
          attributes: ['id', 'full_name'],
        },
      ],
      order: [['published_at', 'DESC'], ['created_at', 'DESC']],
      ...(limit ? { limit, offset } : {}),
    });

    const meta = buildPaginationMeta(count, page, size);
    return {
      ...meta,
      meta,
      count,
      rows,
      articles: rows,
    };
  }

  /**
   * Get article detail by slug or ID
   */
  async getArticleBySlugOrId(identifier) {
    const isNum = !isNaN(identifier);
    const where = isNum ? { id: identifier } : { slug: identifier };

    const article = await LegalArticle.findOne({
      where,
      include: [
        {
          model: LegalCategory,
          as: 'category',
          attributes: ['id', 'name', 'slug'],
        },
        {
          model: Law,
          as: 'law',
          attributes: ['id', 'title', 'short_name', 'slug'],
        },
        {
          model: Section,
          as: 'section',
          attributes: ['id', 'section_number', 'title', 'layman_explanation'],
        },
        {
          model: User,
          as: 'author',
          attributes: ['id', 'full_name', 'avatar_url'],
        },
        {
          model: User,
          as: 'reviewer',
          attributes: ['id', 'full_name'],
        },
      ],
    });

    if (!article) {
      throw new Error('Legal Article not found.');
    }
    return article;
  }

  /**
   * Admin / Author: Create new article
   */
  async createArticle(data, userId) {
    let slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const existing = await LegalArticle.findOne({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    const article = await LegalArticle.create({
      ...data,
      slug,
      author_id: userId,
      status: data.status || 'PUBLISHED',
      published_at: data.status === 'PUBLISHED' ? new Date() : null,
    });

    // Create version 1
    await ArticleVersion.create({
      article_id: article.id,
      version_number: 1,
      content_markdown: data.content_markdown,
      edited_by: userId,
      change_summary: 'Initial publication / draft creation',
    });

    return article;
  }

  async updateArticle(id, data, userId) {
    const article = await LegalArticle.findByPk(id);
    if (!article) throw new Error('Article not found.');

    const previousContent = article.content_markdown;
    await article.update(data);

    if (data.content_markdown && data.content_markdown !== previousContent) {
      const versionCount = await ArticleVersion.count({ where: { article_id: id } });
      await ArticleVersion.create({
        article_id: id,
        version_number: versionCount + 1,
        content_markdown: data.content_markdown,
        edited_by: userId,
        change_summary: data.change_summary || 'Article content updated',
      });
    }

    return article;
  }

  async updateArticleStatus(id, status, reviewerId) {
    const article = await LegalArticle.findByPk(id);
    if (!article) throw new Error('Article not found.');

    article.status = status;
    if (reviewerId) article.reviewer_id = reviewerId;
    if (status === 'PUBLISHED' && !article.published_at) {
      article.published_at = new Date();
    }
    await article.save();
    return article;
  }

  async deleteArticle(id) {
    const article = await LegalArticle.findByPk(id);
    if (!article) throw new Error('Article not found.');
    await article.destroy();
    return { id: Number(id), deleted: true };
  }

  /**
   * Enriches a syllabus module with ChatGPT / Gemini + Live Web (DuckDuckGo / Wikipedia) study notes
   */
  async getAiWebStudyGuide(identifier) {
    const article = await this.getArticleBySlugOrId(identifier);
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
    ]
      .filter(Boolean)
      .join('\n\n');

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
}

module.exports = new ArticleService();
