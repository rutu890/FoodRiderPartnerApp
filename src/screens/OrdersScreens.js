
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../color';

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order history</Text>
      <Text style={styles.subtitle}>Your completed and cancelled deliveries.</Text>
      {['YD-20485', 'YD-20479', 'YD-20476'].map((id, i) => (
        <View style={styles.card} key={id}>
          <Text style={styles.id}>#{id}</Text>
          <Text style={styles.route}>Restaurant → Customer</Text>
          <Text style={styles.status}>{i === 1 ? 'Cancelled' : 'Delivered'}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.soft, padding: 22 },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  subtitle: { color: colors.muted, marginVertical: 10 },
  card: { backgroundColor: colors.white, borderRadius: 18, padding: 20, marginTop: 14 },
  id: { color: colors.orangeDeep, fontWeight: '800' },
  route: { color: colors.ink, marginTop: 9 },
  status: { color: colors.teal, marginTop: 8, fontWeight: '700' },
});
