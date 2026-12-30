import { StyleSheet } from 'react-native';

export const typography = StyleSheet.create({
  display: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    lineHeight: 38,
    letterSpacing: -0.8,
  },
  heading: {
    fontFamily: 'Inter-Bold',
    fontSize: 30,
    lineHeight: 38,
    letterSpacing: -0.8,
    textAlign: 'center',
  },
  body: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  button: { fontFamily: 'Inter-SemiBold', fontSize: 16, lineHeight: 22 },
  secondary: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  emphasis: { fontFamily: 'Inter-SemiBold' },
});
