const legalCategoryService = require('../services/legalCategory.service');
const { successResponse } = require('../utils/response.util');

class LegalCategoryController {
  async getAll(req, res, next) {
    try {
      const result = await legalCategoryService.getAllCategories(req.query);
      return successResponse(res, 'Categories fetched', result.categories, 200, result.meta);
    } catch (error) {
      next(error);
    }
  }

  async getBySlug(req, res, next) {
    try {
      const category = await legalCategoryService.getCategoryBySlug(req.params.slug);
      return successResponse(res, 'Category details fetched', category);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const category = await legalCategoryService.getCategoryById(req.params.id);
      return successResponse(res, 'Category fetched', category);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const category = await legalCategoryService.createCategory(req.body);
      return successResponse(res, 'Category created', category, 201);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const category = await legalCategoryService.updateCategory(req.params.id, req.body);
      return successResponse(res, 'Category updated', category);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new LegalCategoryController();
