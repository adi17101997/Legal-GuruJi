const { Op } = require('sequelize');
const { LegalArticle, ArticleVersion, LegalCategory, Law, Section, User } = require('../models');

class ArticleService {
  /**
   * Get public published articles
   */
  async getArticles(query = {}) {
    const page = parseInt(query.page, 10) || 1;
    const limit = parseInt(query.limit, 10) || 12;
    const offset = (page - 1) * limit;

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
      limit,
      offset,
    });

    return {
      total: count,
      page,
      limit,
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
}

module.exports = new ArticleService();
