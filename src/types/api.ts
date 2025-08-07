/* API types */

/**
 * Standard API response structure.
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Pagination information for API results.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}

/**
 * API response with pagination.
 */
export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: Pagination;
}