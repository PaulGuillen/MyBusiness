import React, { useState } from 'react';
import { Animated, Pressable, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@/designSystem/theme/useTheme';
import { typography } from '@/designSystem/typography/typography';

export function ContinueButton({
  label,
  onPress,
  reduced,
}: {
  label: string;
  onPress: () => void;
  reduced: boolean;
}) {
  const theme = useTheme();
  const [scale] = useState(() => new Animated.Value(1));
  function press(toValue: number) {
    Animated.timing(scale, {
      toValue,
      duration: 120,
      useNativeDriver: true,
    }).start();
  }
  return (
    <Animated.View style={{ transform: [{ scale: reduced ? 1 : scale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        onPressIn={() => press(0.98)}
        onPressOut={() => press(1)}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: pressed ? theme.pressed : theme.primary },
        ]}
      >
        <Text style={[typography.button, { color: theme.onPrimary }]}>
          {label}
        </Text>
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Path
            d="M5 12h14m-7-7 7 7-7 7"
            stroke={theme.onPrimary}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 56,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    gap: 8,
  },
});
