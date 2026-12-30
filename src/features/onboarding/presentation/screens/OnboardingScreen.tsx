import React, { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { Brand } from '@/designSystem/components/Brand';
import { useTheme } from '@/designSystem/theme/useTheme';
import { typography } from '@/designSystem/typography/typography';
import { useReducedMotion } from '@/shared/hooks/useReducedMotion';
import { useOnboarding } from '../hooks/useOnboarding';
import { Progress } from '../components/Progress';
import { ContinueButton } from '../components/ContinueButton';

interface Props {
  onStart: () => void;
  onSignIn: () => void;
}

export function OnboardingScreen({ onStart, onSignIn }: Props) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const reduced = useReducedMotion() ?? true;
  const { index, slide, isLast, swipe, next, skip } = useOnboarding();
  const [opacity] = useState(() => new Animated.Value(1));
  useEffect(() => {
    if (reduced) {
      opacity.setValue(1);
      return;
    }
    opacity.setValue(0.3);
    const animation = Animated.timing(opacity, {
      toValue: 1,
      duration: 280,
      easing: Easing.bezier(0.2, 0, 0, 1),
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [index, reduced, opacity]);
  const secondary = [typography.secondary, { color: theme.secondary }];

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Math.max(40, insets.top),
          paddingBottom: Math.max(32, insets.bottom),
          paddingHorizontal: 24 + Math.max(insets.left, insets.right),
        },
      ]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Brand />
        {!isLast && (
          <Pressable
            accessibilityRole="button"
            onPress={skip}
            style={styles.skip}
          >
            <Text style={secondary}>Omitir</Text>
          </Pressable>
        )}
      </View>
      <Animated.View {...swipe} style={[styles.page, { opacity }]}>
        <View style={styles.art} pointerEvents="none">
          <SvgXml
            xml={slide.image[theme.mode]}
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid meet"
          />
        </View>
        <View style={styles.copy}>
          <Text
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            style={[typography.heading, { color: theme.text }]}
          >
            {slide.title}
          </Text>
          <Text style={[typography.body, { color: theme.secondary }]}>
            {slide.description}
          </Text>
        </View>
      </Animated.View>
      <Progress index={index} reduced={reduced} />
      <View style={styles.actions}>
        <ContinueButton
          reduced={reduced}
          label={isLast ? 'Comenzar' : 'Continuar'}
          onPress={isLast ? onStart : next}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Inicia sesión"
          onPress={onSignIn}
          style={styles.signIn}
        >
          <Text style={secondary}>
            ¿Ya tienes una cuenta?{' '}
            <Text style={[typography.emphasis, { color: theme.text }]}>
              Inicia sesión
            </Text>
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, width: '100%', alignSelf: 'center', maxWidth: 520 },
  header: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skip: {
    minHeight: 48,
    minWidth: 48,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  page: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: 16,
    paddingBottom: 24,
  },
  art: {
    width: '100%',
    maxWidth: 340,
    minHeight: 165,
    flexBasis: 0,
    flexGrow: 1,
    alignSelf: 'center',
  },
  copy: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 320,
    gap: 12,
    paddingTop: 16,
  },
  actions: { marginTop: 24, gap: 16 },
  signIn: { minHeight: 48, alignItems: 'center', justifyContent: 'center' },
});
