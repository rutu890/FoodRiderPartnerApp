
import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors } from '../../color';

export default function AppInput({
  label,
  error,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  placeholder,
  autoCapitalize = 'none',
}) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        placeholder={placeholder || label}
        placeholderTextColor={colors.muted}
        autoCapitalize={autoCapitalize}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: {
    fontSize: 13,
    color: colors.ink,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    height: 54,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.soft,
    paddingHorizontal: 16,
    color: colors.ink,
    fontSize: 15,
  },
  inputError: { borderColor: colors.watermelon },
  error: {
    color: colors.watermelon,
    fontSize: 12,
    marginTop: 5,
  },
});
