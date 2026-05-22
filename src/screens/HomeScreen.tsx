import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import DynamicField from '../components/DynamicField';

import { formConfig } from '../config/formConfig';

import {
  saveFormData,
  getFormData,
  clearFormData,
} from '../services/storage';

import { validateForm } from '../utils/validation';

import { FormData, FormErrors, FormValue } from '../types/form';

export default function HomeScreen() {
  const [formValues, setFormValues] = useState<FormData>({});
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});

  const requiredFields = useMemo(() => {
    return formConfig.fields.filter((field) => field.required);
  }, []);

  const loadData = useCallback(async () => {
    const data = await getFormData();

    if (data) {
      setFormValues(data);
      setSubmittedData(data);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleChange = useCallback((fieldId: string, value: FormValue) => {
    setFormValues((prev) => ({
      ...prev,
      [fieldId]: value,
    }));

    setErrors((prev) => {
      const updatedErrors = { ...prev };
      delete updatedErrors[fieldId];
      return updatedErrors;
    });
  }, []);

  const handleSubmit = useCallback(async () => {
    const validationErrors = validateForm(requiredFields, formValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);

      Alert.alert('Erro', 'Preencha todos os campos obrigatórios.');
      return;
    }

    setErrors({});

    await saveFormData(formValues);

    setSubmittedData(formValues);

    Alert.alert('Sucesso', 'Dados salvos com sucesso!');
  }, [formValues, requiredFields]);

  const handleClear = useCallback(async () => {
    await clearFormData();

    setFormValues({});
    setSubmittedData(null);
    setErrors({});

    Alert.alert('Dados removidos', 'Os dados foram apagados.');
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.badge}>Checkpoint 3</Text>

          <Text style={styles.title}>{formConfig.title}</Text>

          <Text style={styles.subtitle}>
            Formulário gerado dinamicamente a partir de uma estrutura JSON.
          </Text>
        </View>

        <View style={styles.formArea}>
          {formConfig.fields.map((field) => (
            <DynamicField
              key={field.id}
              field={field}
              value={formValues[field.id] ?? ''}
              error={errors[field.id]}
              onChange={(value) => handleChange(field.id, value)}
            />
          ))}
        </View>

        <View style={styles.buttonArea}>
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Salvar dados</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.clearButton} onPress={handleClear}>
            <Text style={styles.clearButtonText}>Limpar dados</Text>
          </TouchableOpacity>
        </View>

        {submittedData && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Resultado do formulário</Text>

            {Object.entries(submittedData).map(([key, value]) => (
              <View key={key} style={styles.resultItem}>
                <Text style={styles.resultKey}>{key}</Text>
                <Text style={styles.resultValue}>{String(value)}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#f3faf8',
    alignItems: 'center',
  },

  card: {
    width: '100%',
    maxWidth: 780,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 28,
    borderWidth: 1,
    borderColor: '#dce8ec',
  },

  header: {
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#eef2f4',
  },

  badge: {
    backgroundColor: '#e8f8f1',
    color: '#3c9f78',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 999,
    fontWeight: '800',
    fontSize: 13,
    marginBottom: 14,
    letterSpacing: 0.3,
  },

  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#182230',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 15,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 23,
    maxWidth: 520,
  },

  formArea: {
    width: '100%',
  },

  buttonArea: {
    marginTop: 10,
    gap: 12,
  },

  button: {
    backgroundColor: '#63BB96',
    paddingVertical: 17,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 0.2,
  },

  clearButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 17,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#6388BB',
  },

  clearButtonText: {
    color: '#6388BB',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 0.2,
  },

  resultContainer: {
    marginTop: 32,
    padding: 22,
    borderRadius: 22,
    backgroundColor: '#f8fbfc',
    borderWidth: 1,
    borderColor: '#dce8ec',
  },

  resultTitle: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 18,
    color: '#182230',
  },

  resultItem: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#edf2f4',
  },

  resultKey: {
    fontWeight: '900',
    color: '#6388BB',
    marginBottom: 5,
    fontSize: 13,
    textTransform: 'uppercase',
  },

  resultValue: {
    color: '#1f2937',
    fontSize: 15,
    fontWeight: '500',
  },
});