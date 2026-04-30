/**
 * @template T
 * @param {T[]} items
 * @param {number} page 0-based
 * @param {number} [pageSize=2]
 * @returns {T[]}
 */
export function sliceTestimonialsPage(items, page, pageSize = 2) {
  const start = page * pageSize;
  return items.slice(start, start + pageSize);
}

/**
 * @param {number} itemCount
 * @param {number} [pageSize=2]
 * @returns {number}
 */
export function testimonialTotalPages(itemCount, pageSize = 2) {
  return Math.max(1, Math.ceil(itemCount / pageSize));
}
