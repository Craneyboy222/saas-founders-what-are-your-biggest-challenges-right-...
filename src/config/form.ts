export const FORM_CONFIG = {
  validation: {
    maxNameLength: 50, // Maximum length for name fields
    maxEmailLength: 100, // Maximum length for email fields
    passwordMinLength: 8, // Minimum length for password fields
  },
  errorMessages: {
    requiredField: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    passwordTooShort: 'Password must be at least 8 characters long.'
  },
  submitTimeout: 10000 // Timeout in ms for form submissions
};