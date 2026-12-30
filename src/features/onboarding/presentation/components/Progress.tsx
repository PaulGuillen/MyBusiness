import React, { useEffect, useState } from 'react';
import { View, Animated, Easing, StyleSheet } from 'react-native';
import { useTheme } from '@/designSystem/theme/useTheme';
import { slides } from '../slides';

function Dot({ active, reduced }: { active: boolean; reduced: boolean }) {
  const theme = useTheme();
  const [width] = useState(() => new Animated.Value(active ? 28 : 6));
  useEffect(() => {
    const target = active ? 28 : 6;
    if (reduced) {
      width.setValue(target);
      return;
    }
    const animation = Animated.timing(width, {
      toValue: target,
      duration: 280,
      easing: Easing.bezier(0.2, 0, 0, 1),
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [active, reduced, width]);
  return (
    <Animated.View
      style={[
        styles.dot,
        { width, backgroundColor: active ? theme.primary : theme.inactive },
      ]}
    />
  );
}

export function Progress({
  index,
  reduced,
}: {
  index: number;
  reduced: boolean;
}) {
  return (
    <View
      style={styles.row}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel="Progreso"
      accessibilityValue={{ min: 1, max: slides.length, now: index + 1 }}
    >
      {slides.map((slide, i) => (
        <Dot key={slide.title} active={index === i} reduced={reduced} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignSelf: 'center', gap: 8 },
  dot: { height: 6, borderRadius: 3 },
});
