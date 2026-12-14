/**
 * Standardized 0-indexed Pagination Utility
 * Defaults: page = 0, size = 10
 */

const parsePagination = (query = {}, defaultSize = 10) => {
  if (query.all === 'true' || query.all === true) {
    return {
      all: true,
      page: 0,
      size: null,
      limit: null,
      offset: 0,
    };
  }

  const rawPage = query.page !== undefined && query.page !== '' ? parseInt(query.page, 10) : 0;
  const page = Number.isFinite(rawPage) && rawPage >= 0 ? rawPage : 0;

  const rawSize =
    query.size !== undefined && query.size !== ''
      ? parseInt(query.size, 10)
      : query.limit !== undefined && query.limit !== ''
      ? parseInt(query.limit, 10)
      : defaultSize;

  const size = Number.isFinite(rawSize) && rawSize > 0 ? Math.min(rawSize, 100) : defaultSize;
  const offset = page * size;

  return {
    all: false,
    page,
    size,
    limit: size,
    offset,
  };
};

const buildPaginationMeta = (total, page = 0, size = 10) => {
  const safeTotal = Number(total) || 0;
  if (!size) {
    return {
      total: safeTotal,
      page: 0,
      size: safeTotal,
      limit: safeTotal,
      totalPages: safeTotal > 0 ? 1 : 0,
      hasNext: false,
      hasPrev: false,
    };
  }
  const totalPages = Math.ceil(safeTotal / size);
  return {
    total: safeTotal,
    page,
    size,
    limit: size,
    totalPages,
    hasNext: (page + 1) * size < safeTotal,
    hasPrev: page > 0,
  };
};

module.exports = {
  parsePagination,
  buildPaginationMeta,
};
