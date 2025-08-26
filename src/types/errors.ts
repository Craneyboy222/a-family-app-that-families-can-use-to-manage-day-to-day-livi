/* Error types */

/**
 * Represents a generic application error.
 */
export class AppError extends Error {
  public code: number;

  constructor(message: string, code: number = 500) {
    super(message);
    this.name = 'AppError';
    this.code = code;
  }
}

/**
 * Represents a not found error.
 */
export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 404);
  }
}

/**
 * Represents a validation error.
 */
export class ValidationError extends AppError {
  public details: string[];

  constructor(message: string = 'Validation failed', details: string[] = []) {
    super(message, 422);
    this.details = details;
  }
}