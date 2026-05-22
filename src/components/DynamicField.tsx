import React from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
} from 'react-native';

import { FormField, FormValue } from '../types/form';

type Props = {
  field: FormField;
  value: FormValue;
  error?: string;
  onChange: (value: FormValue) => void;
};

export default function DynamicField({ field, value, error, onChange }: Props) {
  switch (field.type) {
    case 'text':
    case 'email':
    case 'password':
    case 'number':
    case 'date':
    case 'textarea':
    case 'multiline':
      return (
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>
            {field.label}
            {field.required && <Text style={styles.required}> *</Text>}
          </Text>

          <TextInput
            style={[
              styles.input,
              error && styles.inputError,
              (field.type === 'textarea' || field.type === 'multiline') &&
                styles.textarea,
            ]}
            placeholder={field.type === 'date' ? 'DD/MM/AAAA' : field.label}
            placeholderTextColor="#8a8f98"
            secureTextEntry={field.type === 'password'}
            keyboardType={
              field.type === 'number'
                ? 'numeric'
                : field.type === 'email'
                  ? 'email-address'
                  : 'default'
            }
            multiline={field.type === 'textarea' || field.type === 'multiline'}
            value={String(value || '')}
            onChangeText={(text) => onChange(text)}
          />

          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
      );

    case 'checkbox':
      return (
        <View style={styles.fieldContainer}>
          <Pressable
            style={[
              styles.checkboxContainer,
              error && styles.inputError,
            ]}
            onPress={() => onChange(!Boolean(value))}
          >
            <View
              style={[
                styles.checkbox,
                Boolean(value) && styles.checkboxChecked,
              ]}
            >
              {Boolean(value) && <Text style={styles.checkboxIcon}>✓</Text>}
            </View>

            <Text style={styles.checkboxLabel}>
              {field.label}
              {field.required && <Text style={styles.required}> *</Text>}
            </Text>
          </Pressable>

          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
      );

    case 'switch':
      return (
        <View style={styles.fieldContainer}>
          <View style={styles.switchContainer}>
            <Text style={styles.label}>
              {field.label}
              {field.required && <Text style={styles.required}> *</Text>}
            </Text>

            <Pressable
              style={[
                styles.customSwitch,
                Boolean(value) && styles.customSwitchActive,
              ]}
              onPress={() => onChange(!Boolean(value))}
            >
              <View
                style={[
                  styles.switchThumb,
                  Boolean(value) && styles.switchThumbActive,
                ]}
              />
            </Pressable>
          </View>

          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
      );

    case 'radio':
      return (
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>
            {field.label}
            {field.required && <Text style={styles.required}> *</Text>}
          </Text>

          {field.options?.map((option) => (
            <Pressable
              key={option.value}
              style={[
                styles.option,
                value === option.value && styles.selectedOption,
                error && styles.inputError,
              ]}
              onPress={() => onChange(option.value)}
            >
              <View
                style={[
                  styles.radioCircle,
                  value === option.value && styles.radioCircleSelected,
                ]}
              >
                {value === option.value && <View style={styles.radioDot} />}
              </View>

              <Text style={styles.optionText}>{option.label}</Text>
            </Pressable>
          ))}

          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
      );

    case 'select':
      return (
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>
            {field.label}
            {field.required && <Text style={styles.required}> *</Text>}
          </Text>

          <View style={styles.selectBox}>
            {field.options?.map((option) => (
              <Pressable
                key={option.value}
                style={[
                  styles.selectOption,
                  value === option.value && styles.selectOptionSelected,
                  error && styles.inputError,
                ]}
                onPress={() => onChange(option.value)}
              >
                <Text
                  style={[
                    styles.selectText,
                    value === option.value && styles.selectTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>

          {error && <Text style={styles.errorText}>{error}</Text>}
        </View>
      );

    default:
      return null;
  }
}

const styles = StyleSheet.create({
  fieldContainer: {
    marginBottom: 22,
  },

  label: {
    fontSize: 14,
    marginBottom: 9,
    fontWeight: '700',
    color: '#1f2937',
    letterSpacing: 0.2,
  },

  required: {
    color: '#6388BB',
  },

  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#d9e2e8',
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    backgroundColor: '#ffffff',
    color: '#1f2937',
  },

  inputError: {
    borderColor: '#dc2626',
    borderWidth: 1.5,
  },

  errorText: {
    color: '#dc2626',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },

  textarea: {
    height: 115,
    textAlignVertical: 'top',
    paddingTop: 14,
  },

  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d9e2e8',
    borderRadius: 18,
    padding: 16,
  },

  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: '#63BB96',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },

  checkboxChecked: {
    backgroundColor: '#63BB96',
    borderColor: '#63BB96',
  },

  checkboxIcon: {
    color: '#ffffff',
    fontWeight: '900',
    fontSize: 16,
  },

  checkboxLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2937',
  },

  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d9e2e8',
    borderRadius: 18,
    padding: 16,
  },

  customSwitch: {
    width: 52,
    height: 30,
    borderRadius: 999,
    backgroundColor: '#d1d5db',
    padding: 3,
    justifyContent: 'center',
  },

  customSwitchActive: {
    backgroundColor: '#63B3BB',
  },

  switchThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ffffff',
  },

  switchThumbActive: {
    marginLeft: 22,
    backgroundColor: '#6388BB',
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#d9e2e8',
    borderRadius: 18,
    marginBottom: 10,
    backgroundColor: '#ffffff',
    gap: 12,
  },

  selectedOption: {
    backgroundColor: '#f0fbf7',
    borderColor: '#63BB96',
  },

  optionText: {
    fontSize: 15,
    color: '#1f2937',
    fontWeight: '600',
  },

  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#63B3BB',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },

  radioCircleSelected: {
    borderColor: '#6388BB',
  },

  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#6388BB',
  },

  selectBox: {
    gap: 10,
  },

  selectOption: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#d9e2e8',
    borderRadius: 18,
    backgroundColor: '#ffffff',
  },

  selectOptionSelected: {
    backgroundColor: '#eef8fa',
    borderColor: '#63B3BB',
  },

  selectText: {
    fontSize: 15,
    color: '#1f2937',
    fontWeight: '600',
  },

  selectTextSelected: {
    color: '#6388BB',
    fontWeight: '800',
  },
});