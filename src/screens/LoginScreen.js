
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/authSlice';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { colors } from '../../color';
import { validateMobile } from '../utils/validation';

export default function LoginScreen({ navigation }) {
  const dispatch = useDispatch();
  const submitting = useSelector(state => state.auth.submitting);

  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleLogin = async () => {
    const nextErrors = {};

    if (!validateMobile(mobile))
      nextErrors.mobile = 'Enter a valid 10-digit mobile number';

    if (!password)
      nextErrors.password = 'Password is required';

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) return;

    const result = await dispatch(loginUser({ mobile, password }));

    if (loginUser.rejected.match(result)) {
      Alert.alert('Login failed', result.payload || 'Please try again');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.white }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Welcome back, Rider</Text>
        <Text style={styles.subtitle}>
          Log in to start accepting deliveries.
        </Text>

        <AppInput
          label="Mobile number"
          value={mobile}
          onChangeText={text => setMobile(text.replace(/\D/g, '').slice(0, 10))}
          keyboardType="phone-pad"
          placeholder="10-digit mobile number"
          error={errors.mobile}
        />

        <AppInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Enter password"
          error={errors.password}
        />

        <AppButton title="Log in" loading={submitting} onPress={handleLogin} />

        <View style={{ height: 14 }} />

        <AppButton
          title="Register as a rider"
          outline
          onPress={() => navigation.navigate('Register')}
        />

        <Text style={styles.demo}>
          Mock login: Register an account first, then use those credentials.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
  },
  heading: {
    fontSize: 29,
    fontWeight: '800',
    color: colors.ink,
  },
  subtitle: {
    fontSize: 15,
    color: colors.muted,
    marginTop: 8,
    marginBottom: 30,
  },
  demo: {
    textAlign: 'center',
    marginTop: 24,
    color: colors.muted,
    lineHeight: 19,
    fontSize: 12,
  },
});
