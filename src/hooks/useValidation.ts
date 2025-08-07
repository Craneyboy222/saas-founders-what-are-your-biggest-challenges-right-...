import { useState, useEffect } from 'react';

interface ValidationRules {
  [key: string]: (value: string) => string | null;
}

export function useValidation<T>(values: T, validationRules: ValidationRules) {
  const [errors, setErrors] = useState<{ [key: string]: string | null }>({});

  useEffect(() => {
    const validationErrors: { [key: string]: string | null } = {};
    for (const field in validationRules) {
      if (validationRules.hasOwnProperty(field)) {
        const error = validationRules[field](values[field]);
        if (error) {
          validationErrors[field] = error;
        }
      }
    }
    setErrors(validationErrors);
  }, [values, validationRules]);

  return errors;
}