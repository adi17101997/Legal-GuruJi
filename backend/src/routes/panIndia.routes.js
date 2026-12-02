const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const {
  Jurisdiction,
  CourtOrTribunal,
  LandmarkJudgment,
  LegalChecklistTemplate,
  LegalCategory,
  Section,
  Law,
} = require('../models');
const { authMiddleware } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const { successResponse, errorResponse } = require('../utils/response.util');
const { adaptIndiaCodeExport } = require('../ingestion/indiaCodeAdapter');
const { upsertStatutoryPackage } = require('../ingestion/upsertEngine');

/**
 * GET /api/v1/pan-india/country-codes
 * Returns all world country dial codes (India +91 first, then alphabetical)
 */
router.get('/country-codes', async (req, res) => {
  try {
    const filePath = path.resolve(__dirname, '../../data/reference/countryCodes.json');
    const countries = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    return successResponse(res, countries, 'Country dial codes retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * GET /api/v1/pan-india/states
 * Returns all Indian States & Union Territories from Jurisdiction DB (with JSON fallback)
 */
router.get('/states', async (req, res) => {
  try {
    let states = await Jurisdiction.findAll({
      where: { type: ['STATE', 'UNION_TERRITORY'] },
      attributes: ['id', 'code', 'name', 'type', 'high_court_name'],
      order: [['name', 'ASC']],
    });

    if (!states || states.length === 0) {
      const fallbackPath = path.resolve(
        __dirname,
        '../../data/statutes/central/00-jurisdictions-and-36-domains.json'
      );
      const parsed = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
      states = (parsed.jurisdictions || [])
        .filter((j) => j.type === 'STATE' || j.type === 'UNION_TERRITORY')
        .sort((a, b) => a.name.localeCompare(b.name));
    }

    return successResponse(res, states, 'Indian States & Union Territories retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * GET /api/v1/pan-india/jurisdictions
 */
router.get('/jurisdictions', async (req, res) => {
  try {
    const jurisdictions = await Jurisdiction.findAll({
      order: [['type', 'ASC'], ['name', 'ASC']],
    });
    return successResponse(res, jurisdictions, 'Jurisdictions retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * GET /api/v1/pan-india/courts
 */
router.get('/courts', async (req, res) => {
  try {
    const courts = await CourtOrTribunal.findAll({
      include: [{ model: Jurisdiction, as: 'jurisdiction', attributes: ['code', 'name'] }],
      order: [['court_type', 'ASC'], ['name', 'ASC']],
    });
    return successResponse(res, courts, 'Courts & Tribunals retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * GET /api/v1/pan-india/judgments
 */
router.get('/judgments', async (req, res) => {
  try {
    const judgments = await LandmarkJudgment.findAll({
      include: [
        { model: CourtOrTribunal, as: 'court', attributes: ['name', 'short_code', 'court_type'] },
        {
          model: Section,
          as: 'sections',
          attributes: ['id', 'section_number', 'title'],
          include: [{ model: Law, as: 'law', attributes: ['id', 'short_name', 'slug'] }],
        },
      ],
      order: [['judgment_date', 'DESC']],
    });
    return successResponse(res, judgments, 'Landmark judgments retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * GET /api/v1/pan-india/checklists
 */
router.get('/checklists', async (req, res) => {
  try {
    const checklists = await LegalChecklistTemplate.findAll({
      where: { is_active: true },
      include: [{ model: LegalCategory, as: 'category', attributes: ['id', 'name', 'slug'] }],
      order: [['id', 'ASC']],
    });
    return successResponse(res, checklists, 'Legal checklists retrieved successfully');
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
});

/**
 * POST /api/v1/pan-india/ingest (Admin / Legal Editor Bulk JSON Ingestion)
 */
router.post('/ingest', authMiddleware, requireRole(['ADMIN', 'OWNER', 'LEGAL_EDITOR']), async (req, res) => {
  try {
    const payload = req.body;
    const normalized = payload.format === 'INDIA_CODE' ? adaptIndiaCodeExport(payload.data) : payload;
    const stats = await upsertStatutoryPackage(normalized, 'admin-upload');
    return successResponse(res, stats, 'Statutory package ingested successfully', 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
});

module.exports = router;
