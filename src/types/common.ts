/* Common types */

/**
 * Represents a generic dictionary type.
 */
export type Dictionary<T> = {
  [key: string]: T;
};

/**
 * Represents pagination information.
 */
export interface Pagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}