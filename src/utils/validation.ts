import { FormData, FormErrors, FormField } from '../types/form';

export const validateForm = (
  fields: FormField[],
  values: FormData
): FormErrors => {
  const errors: FormErrors = {};

  fields.forEach((field) => {
    const value = values[field.id];

    if (!field.required) {
      return;
    }

    if (
      value === '' ||
      value === undefined ||
      value === false
    ) {
      errors[field.id] = 'Campo obrigatório';
    }
  });

  return errors;
};