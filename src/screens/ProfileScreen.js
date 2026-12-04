
import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../store/authSlice';
import { colors } from '../../color';

export default function ProfileScreen() {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);

  const confirmLogout = () =>
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => dispatch(logoutUser()) },
    ]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(user?.fullName || 'R').slice(0, 1).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.name}>{user?.fullName || 'Rider Partner'}</Text>
        <Text style={styles.mobile}>+91 {user?.mobile}</Text>
        <Text style={styles.role}>YUDU RIDER PARTNER</Text>
      </View>

      {[
        ['Documents', 'Verification and uploaded documents'],
        ['Vehicle details', user?.vehicle || 'Vehicle'],
        ['Bank account', 'Manage payout account'],
        ['Ratings & reviews', 'View customer feedback'],
      ].map(([title, detail]) => (
        <View style={styles.item} key={title}>
          <Text style={styles.itemTitle}>{title}</Text>
          <Text style={styles.itemDetail}>{detail}</Text>
        </View>
      ))}

      <Pressable style={styles.logout} onPress={confirmLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.soft, padding: 22 },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  hero: { backgroundColor: colors.orange, borderRadius: 23, padding: 22, marginVertical: 20 },
  avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: colors.cream, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: colors.orangeDeep, fontSize: 24, fontWeight: '900' },
  name: { color: colors.white, fontSize: 22, fontWeight: '800', marginTop: 12 },
  mobile: { color: colors.white, marginTop: 5 },
  role: { color: colors.mango, fontWeight: '800', fontSize: 11, marginTop: 12 },
  item: { backgroundColor: colors.white, padding: 17, borderRadius: 15, marginBottom: 10 },
  itemTitle: { color: colors.ink, fontWeight: '800' },
  itemDetail: { color: colors.muted, marginTop: 5, fontSize: 12 },
  logout: { borderColor: colors.watermelon, borderWidth: 1, borderRadius: 15, padding: 16, marginTop: 15, alignItems: 'center' },
  logoutText: { color: colors.watermelon, fontWeight: '800' },
});
