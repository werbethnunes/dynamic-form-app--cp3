import AsyncStorage from '@react-native-async-storage/async-storage';

import { FormData } from '../types/form';

const STORAGE_KEY = '@dynamic_form_cp3';

export const saveFormData = async (data: FormData): Promise<void> => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const getFormData = async (): Promise<FormData | null> => {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  if (!data) {
    return null;
  }

  return JSON.parse(data) as FormData;
};

export const clearFormData = async (): Promise<void> => {
  await AsyncStorage.removeItem(STORAGE_KEY);
};