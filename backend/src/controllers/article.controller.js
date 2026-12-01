const articleService = require('../services/article.service');
const { successResponse } = require('../utils/response.util');
const { logAudit } = require('../middleware/audit.middleware');

class ArticleController {
  async getArticles(req, res, next) {
    try {
      const result = await articleService.getArticles(req.query);
      return successResponse(res, 'Articles retrieved', result.rows, 200, { total: result.count });
    } catch (error) {
      next(error);
    }
  }

  async getBySlug(req, res, next) {
    try {
      const article = await articleService.getArticleBySlug(req.params.slug);
      return successResponse(res, 'Article details', article);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const article = await articleService.createArticle(req.user.id, req.body);
      await logAudit(req, 'CREATE_ARTICLE', 'Article', article.id, `Created article "${article.title}"`);
      return successResponse(res, 'Article published', article, 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const article = await articleService.updateArticle(req.params.id, req.body);
      await logAudit(req, 'UPDATE_ARTICLE', 'Article', article.id, `Updated article`);
      return successResponse(res, 'Article updated', article);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ArticleController();
