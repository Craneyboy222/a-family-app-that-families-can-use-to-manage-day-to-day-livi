/* Validation types */

/**
 * Represents the result of a validation operation.
 */
export interface ValidationResult {
  isValid: boolean;
  errors?: string[];
}

/**
 * Represents a validation rule.
 */
export interface ValidationRule {
  field: string;
  rule: (value: any) => boolean;
  message: string;
}