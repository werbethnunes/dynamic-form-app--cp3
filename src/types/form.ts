export type FieldOption = {
  label: string;
  value: string;
};

export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'multiline'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'switch'
  | 'date';

export type FormField = {
  id: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: FieldOption[];
};

export type FormConfig = {
  title: string;
  fields: FormField[];
};

export type FormValue = string | boolean;

export type FormData = Record<string, FormValue>;

export type FormErrors = Record<string, string>;