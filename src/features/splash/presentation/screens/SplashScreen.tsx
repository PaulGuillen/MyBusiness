import React, { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Brand } from '@/designSystem/components/Brand';
import { useTheme } from '@/designSystem/theme/useTheme';
import { useReducedMotion } from '@/shared/hooks/useReducedMotion';

export const splashDuration = 1500;

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const { background } = useTheme();
  const reduced = useReducedMotion();
  const [progress] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const timer = setTimeout(onFinish, splashDuration);
    return () => clearTimeout(timer);
  }, [onFinish]);
  useEffect(() => {
    if (reduced === undefined) return;
    if (reduced) {
      progress.setValue(1);
      return;
    }
    const reveal = Animated.timing(progress, {
      toValue: 1,
      duration: 300,
      easing: Easing.bezier(0.2, 0, 0, 1),
      useNativeDriver: true,
    });
    reveal.start();
    return () => reveal.stop();
  }, [progress, reduced]);
  return (
    <View style={[styles.screen, { backgroundColor: background }]}>
      <Animated.View
        style={{
          opacity: progress,
          transform: [
            {
              scale: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0.95, 1],
              }),
            },
          ],
        }}
      >
        <Brand large />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
