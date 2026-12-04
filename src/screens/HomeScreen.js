
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  Animated,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../../color';

export default function HomeScreen() {
  const [online, setOnline] = useState(false);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.035,
          duration: 1100,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();
    return () => animation.stop();
  }, [pulse]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Rider 👋</Text>
          <Text style={styles.subtitle}>Ready for today's deliveries?</Text>
        </View>
        <Ionicons name="notifications-outline" size={25} color={colors.ink} />
      </View>

      <LinearGradient colors={gradients.hero} style={styles.onlineCard}>
        <View style={styles.onlineRow}>
          <View>
            <Text style={styles.onlineTitle}>
              You're {online ? 'online' : 'offline'}
            </Text>
            <Text style={styles.onlineSub}>
              {online ? 'Ready to receive orders' : 'Go online to receive orders'}
            </Text>
          </View>
          <Switch
            value={online}
            onValueChange={setOnline}
            trackColor={{ false: colors.border, true: colors.teal }}
            thumbColor={colors.white}
          />
        </View>
        <Text style={styles.onlineHint}>
          {online ? 'Keep your location enabled.' : 'Your choice, your schedule.'}
        </Text>
      </LinearGradient>

      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <View style={styles.mapCard}>
          <Ionicons name="map-outline" size={48} color={colors.orange} />
          <Text style={styles.mapTitle}>Your delivery area</Text>
          <Text style={styles.mapText}>
            Live map and location tracking will connect with Expo Location and
            your backend when integrated.
          </Text>
        </View>
      </Animated.View>

      <Text style={styles.sectionTitle}>Today's overview</Text>
      <View style={styles.stats}>
        <Stat icon="bicycle" label="Deliveries" value="12" />
        <Stat icon="wallet" label="Earnings" value="₹840" />
        <Stat icon="time" label="Online" value="4.5 h" />
      </View>

      <Text style={styles.sectionTitle}>Current delivery</Text>
      <View style={styles.orderCard}>
        <Text style={styles.orderId}>#YD-20483</Text>
        <Text style={styles.orderName}>Spice Route · MG Road</Text>
        <Text style={styles.orderDetails}>Pickup → Ravi Kumar · Lake View Apts</Text>
        <Pressable style={styles.navigate}>
          <Ionicons name="navigate" color={colors.white} size={18} />
          <Text style={styles.navigateText}>Navigate</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function Stat({ icon, label, value }) {
  return (
    <View style={styles.stat}>
      <Ionicons name={icon} color={colors.orange} size={23} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.soft },
  content: { padding: 20, paddingBottom: 35 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: { fontSize: 24, fontWeight: '800', color: colors.ink },
  subtitle: { color: colors.muted, marginTop: 5 },
  onlineCard: { padding: 20, borderRadius: 22, marginBottom: 20 },
  onlineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  onlineTitle: { color: colors.white, fontSize: 21, fontWeight: '800' },
  onlineSub: { color: colors.white, marginTop: 5 },
  onlineHint: { color: colors.white, marginTop: 18, fontSize: 12 },
  mapCard: {
    backgroundColor: colors.white,
    borderRadius: 22,
    minHeight: 180,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    marginBottom: 24,
  },
  mapTitle: { fontSize: 17, fontWeight: '800', marginTop: 10, color: colors.ink },
  mapText: { textAlign: 'center', color: colors.muted, marginTop: 8, lineHeight: 20 },
  sectionTitle: { fontSize: 19, fontWeight: '800', color: colors.ink, marginBottom: 14 },
  stats: { flexDirection: 'row', gap: 10, marginBottom: 25 },
  stat: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 17,
    padding: 15,
    alignItems: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: 7 },
  statLabel: { color: colors.muted, fontSize: 12, marginTop: 4 },
  orderCard: { backgroundColor: colors.white, borderRadius: 20, padding: 20 },
  orderId: { color: colors.orangeDeep, fontWeight: '800' },
  orderName: { fontSize: 17, fontWeight: '700', marginTop: 10, color: colors.ink },
  orderDetails: { color: colors.muted, marginTop: 7, lineHeight: 20 },
  navigate: {
    backgroundColor: colors.orange,
    borderRadius: 14,
    padding: 15,
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  navigateText: { color: colors.white, fontWeight: '700' },
});
