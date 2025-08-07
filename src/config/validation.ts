/* Validation rules */
import { checkSchema } from 'express-validator';

export const userRegistrationValidation = checkSchema({
  name: {
    isString: true,
    isLength: {
      options: { min: 2 },
    },
    errorMessage: 'Name should be at least 2 characters long',
  },
  email: {
    isEmail: true,
    errorMessage: 'Invalid email address',
  },
  password: {
    isLength: {
      options: { min: 8 },
    },
    errorMessage: 'Password should be at least 8 characters long',
  },
});