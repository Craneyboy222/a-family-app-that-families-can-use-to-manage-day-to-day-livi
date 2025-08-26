/* API types */

/**
 * Represents a standard response from the API.
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

/**
 * Represents the structure for API error responses.
 */
export interface ApiError {
  code: number;
  message: string;
  details?: string;
}