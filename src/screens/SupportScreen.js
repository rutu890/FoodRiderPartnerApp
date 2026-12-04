
import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../color';

const topics = ['Orders', 'Payouts', 'Documents', 'Vehicle', 'Account', 'Safety'];

export default function SupportScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Help & support</Text>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>How can we help?</Text>
        <Text style={styles.heroText}>Rider support is here for you.</Text>
      </View>
      <View style={styles.grid}>
        {topics.map((topic, i) => (
          <Pressable
            key={topic}
            style={styles.card}
            onPress={() => Alert.alert(topic, 'Support API integration pending.')}
          >
            <Ionicons
              name={['cube', 'wallet', 'document-text', 'bicycle', 'person', 'shield'][i]}
              size={26}
              color={colors.orange}
            />
            <Text style={styles.cardText}>{topic}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.soft, padding: 22 },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  hero: { backgroundColor: colors.orange, padding: 23, borderRadius: 22, marginTop: 20 },
  heroTitle: { color: colors.white, fontWeight: '800', fontSize: 22 },
  heroText: { color: colors.white, marginTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 22 },
  card: {
    width: '47%',
    backgroundColor: colors.white,
    borderRadius: 18,
    height: 125,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: { fontWeight: '700', color: colors.ink, marginTop: 12 },
});
