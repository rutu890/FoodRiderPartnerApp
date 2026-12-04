
import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors } from '../../color';

const bars = [40, 65, 48, 78, 95, 60, 42];

export default function EarningsScreen() {
  const animations = useRef(bars.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const loops = animations.map((value, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(value, {
            toValue: 1,
            duration: 900 + i * 100,
            useNativeDriver: false,
          }),
          Animated.timing(value, {
            toValue: 0.55,
            duration: 900 + i * 100,
            useNativeDriver: false,
          }),
        ])
      )
    );

    loops.forEach(loop => loop.start());
    return () => loops.forEach(loop => loop.stop());
  }, [animations]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Earnings</Text>
      <View style={styles.hero}>
        <Text style={styles.label}>This week</Text>
        <Text style={styles.amount}>₹18,640</Text>
        <Text style={styles.growth}>↗ 12.4% more than last week</Text>
      </View>
      <Text style={styles.heading}>Weekly earnings</Text>
      <View style={styles.chart}>
        {bars.map((height, i) => (
          <View style={styles.barSlot} key={i}>
            <Animated.View
              style={[
                styles.bar,
                {
                  height,
                  opacity: animations[i].interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.45, 1],
                  }),
                },
              ]}
            />
            <Text style={styles.day}>{'MTWTFSS'[i]}</Text>
          </View>
        ))}
      </View>
      <Text style={styles.note}>
        Demo visualization. Actual earnings and payout history will be loaded
        from your backend.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.soft, padding: 22 },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  hero: { backgroundColor: colors.orange, padding: 23, borderRadius: 22, marginTop: 20 },
  label: { color: colors.white },
  amount: { color: colors.white, fontSize: 34, fontWeight: '900', marginVertical: 9 },
  growth: { color: colors.white, fontWeight: '600' },
  heading: { fontSize: 19, fontWeight: '800', marginTop: 28, color: colors.ink },
  chart: {
    height: 180,
    backgroundColor: colors.white,
    borderRadius: 20,
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    padding: 20,
  },
  barSlot: { alignItems: 'center', justifyContent: 'flex-end' },
  bar: { width: 24, borderRadius: 9, backgroundColor: colors.orange },
  day: { color: colors.muted, marginTop: 8 },
  note: { color: colors.muted, lineHeight: 20, marginTop: 20 },
});
