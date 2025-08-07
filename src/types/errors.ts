/* Error types */

/**
 * Custom error type for API errors.
 */
export class ApiError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'ApiError';
  }
}

/**
 * Error type for validation errors.
 */
export class ValidationError extends Error {
  public fieldErrors: { [key: string]: string };

  constructor(message: string, fieldErrors: { [key: string]: string }) {
    super(message);
    this.fieldErrors = fieldErrors;
    this.name = 'ValidationError';
  }
}