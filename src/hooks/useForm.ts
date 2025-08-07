import { useState, useCallback } from 'react';

interface FormErrors<T> {
  [key: string]: string;
}

export function useForm<T>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});

  const handleChange = useCallback((name: keyof T, value: string | number) => {
    setValues((prevValues) => ({ ...prevValues, [name]: value }));
  }, []);

  const handleSubmit = useCallback((callback: () => void) => (event: React.FormEvent) => {
    event.preventDefault();
    callback();
  }, []);

  return { values, errors, setErrors, handleChange, handleSubmit };
}