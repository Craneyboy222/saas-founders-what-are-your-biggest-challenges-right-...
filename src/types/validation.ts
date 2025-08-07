/* Validation types */

/**
 * Validation result structure.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Function signature for validation functions.
 */
export type Validator<T> = (input: T) => ValidationResult;