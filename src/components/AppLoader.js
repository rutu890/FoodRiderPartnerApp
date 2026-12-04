
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors } from '../../color';

export default function AppLoader() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.orange} />
      <Text style={styles.text}>Preparing your rider experience…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: colors.muted, marginTop: 14 },
});
