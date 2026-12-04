
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Pressable,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../store/authSlice';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { colors } from '../../color';
import { validateRegistration } from '../utils/validation';

const initialValues = {
  fullName: '',
  mobile: '',
  email: '',
  city: '',
  vehicle: 'Bike',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
};

export default function RegisterScreen({ navigation }) {
  const dispatch = useDispatch();
  const submitting = useSelector(state => state.auth.submitting);

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const update = (key, value) =>
    setValues(prev => ({ ...prev, [key]: value }));

  const submit = async () => {
    const validation = validateRegistration(values);
    setErrors(validation);

    if (Object.keys(validation).length) return;

    const result = await dispatch(registerUser(values));

    if (registerUser.fulfilled.match(result)) {
      Alert.alert(
        'Registration successful',
        'Your mock rider account was created. Please log in.',
        [{ text: 'Continue', onPress: () => navigation.replace('Login') }]
      );
    } else {
      Alert.alert('Registration failed', result.payload || 'Try again');
    }
  };

  const vehicleOptions = ['Bike', 'Scooter', 'Cycle'];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Create account</Text>
      <Text style={styles.subtitle}>Personal details · Rider registration</Text>

      <AppInput
        label="Full name"
        value={values.fullName}
        onChangeText={v => update('fullName', v)}
        autoCapitalize="words"
        error={errors.fullName}
      />

      <AppInput
        label="Mobile number"
        value={values.mobile}
        onChangeText={v => update('mobile', v.replace(/\D/g, '').slice(0, 10))}
        keyboardType="phone-pad"
        error={errors.mobile}
      />

      <AppInput
        label="Email address"
        value={values.email}
        onChangeText={v => update('email', v)}
        keyboardType="email-address"
        error={errors.email}
      />

      <AppInput
        label="City"
        value={values.city}
        onChangeText={v => update('city', v)}
        autoCapitalize="words"
        error={errors.city}
      />

      <Text style={styles.label}>Vehicle type</Text>
      <View style={styles.options}>
        {vehicleOptions.map(item => (
          <Pressable
            key={item}
            onPress={() => update('vehicle', item)}
            style={[
              styles.option,
              values.vehicle === item && styles.selected,
            ]}
          >
            <Text
              style={[
                styles.optionText,
                values.vehicle === item && styles.selectedText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>
      {!!errors.vehicle && <Text style={styles.error}>{errors.vehicle}</Text>}

      <AppInput
        label="Password"
        value={values.password}
        onChangeText={v => update('password', v)}
        secureTextEntry
        error={errors.password}
      />

      <AppInput
        label="Confirm password"
        value={values.confirmPassword}
        onChangeText={v => update('confirmPassword', v)}
        secureTextEntry
        error={errors.confirmPassword}
      />

      <Pressable
        onPress={() => update('acceptTerms', !values.acceptTerms)}
        style={styles.terms}
      >
        <Text style={styles.checkbox}>{values.acceptTerms ? '☑' : '□'}</Text>
        <Text style={styles.termsText}>
          I agree to the Terms & Privacy Policy
        </Text>
      </Pressable>
      {!!errors.acceptTerms && (
        <Text style={styles.error}>{errors.acceptTerms}</Text>
      )}

      <AppButton title="Create account" loading={submitting} onPress={submit} />

      <Text style={styles.footer}>
        Already registered?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Login')}>
          Log in
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white },
  container: { padding: 24, paddingBottom: 45 },
  heading: { fontSize: 28, fontWeight: '800', color: colors.ink },
  subtitle: { color: colors.muted, marginTop: 8, marginBottom: 24 },
  label: { fontWeight: '700', color: colors.ink, marginBottom: 10 },
  options: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  option: {
    flex: 1,
    padding: 13,
    alignItems: 'center',
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selected: {
    backgroundColor: colors.cream,
    borderColor: colors.orange,
  },
  optionText: { color: colors.muted, fontWeight: '600' },
  selectedText: { color: colors.orangeDeep },
  terms: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  checkbox: { fontSize: 22, color: colors.orange, marginRight: 10 },
  termsText: { color: colors.ink, fontSize: 13 },
  error: { color: colors.watermelon, marginBottom: 10, fontSize: 12 },
  footer: { textAlign: 'center', marginTop: 20, color: colors.muted },
  link: { color: colors.orangeDeep, fontWeight: '700' },
});
