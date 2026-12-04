
import React, { useRef } from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  Animated,
  StyleSheet,
} from 'react-native';
import { colors } from '../../color';

export default function AppButton({
  title,
  onPress,
  loading = false,
  disabled = false,
  outline = false,
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animate = toValue =>
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 30,
      bounciness: 5,
    }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        onPressIn={() => animate(0.97)}
        onPressOut={() => animate(1)}
        style={[
          styles.button,
          outline && styles.outline,
          (disabled || loading) && styles.disabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={outline ? colors.orange : colors.white} />
        ) : (
          <Text style={[styles.text, outline && styles.outlineText]}>
            {title}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    backgroundColor: colors.orange,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.orange,
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
  outlineText: {
    color: colors.orangeDeep,
  },
});
