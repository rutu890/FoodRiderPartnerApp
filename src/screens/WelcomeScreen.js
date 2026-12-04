
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../../color';
import AppButton from '../components/AppButton';

export default function WelcomeScreen({ navigation }) {
  const fade = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(translate, {
        toValue: 0,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient colors={gradients.hero} style={styles.hero}>
        <Animated.View
          style={[
            styles.content,
            { opacity: fade, transform: [{ translateY: translate }] },
          ]}
        >
          <View style={styles.logo}>
            <Ionicons name="bicycle" size={42} color={colors.white} />
          </View>
          <Text style={styles.brand}>YUDU</Text>
          <Text style={styles.tagline}>Good Food. Good Mood.</Text>
          <Text style={styles.badge}>RIDER PARTNER</Text>
        </Animated.View>
      </LinearGradient>

      <View style={styles.bottom}>
        <Text style={styles.title}>Your journey starts here.</Text>
        <Text style={styles.subtitle}>
          Deliver smiles, earn on your schedule and ride with YUDU.
        </Text>

        <AppButton
          title="Get started"
          onPress={() => navigation.navigate('Login')}
        />

        <Text style={styles.footer}>
          New to YUDU?{' '}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate('Register')}
          >
            Register as a rider
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  hero: {
    flex: 1.1,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  content: { alignItems: 'center' },
  logo: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#FFFFFF30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    color: colors.white,
    fontSize: 44,
    fontWeight: '900',
    letterSpacing: 5,
    marginTop: 15,
  },
  tagline: { color: colors.white, marginTop: 5 },
  badge: {
    marginTop: 14,
    backgroundColor: colors.mango,
    color: colors.ink,
    paddingVertical: 7,
    paddingHorizontal: 17,
    borderRadius: 20,
    fontSize: 11,
    fontWeight: '800',
  },
  bottom: {
    flex: 0.9,
    padding: 28,
    justifyContent: 'center',
  },
  title: { fontSize: 27, color: colors.ink, fontWeight: '800' },
  subtitle: {
    fontSize: 15,
    color: colors.muted,
    lineHeight: 23,
    marginVertical: 15,
  },
  footer: { textAlign: 'center', marginTop: 22, color: colors.muted },
  link: { color: colors.orangeDeep, fontWeight: '700' },
});
