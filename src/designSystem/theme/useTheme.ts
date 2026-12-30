import { useColorScheme } from 'react-native';

const themes = {
  light: {
    mode: 'light',
    background: '#F7F7F7',
    text: '#1A1A1A',
    primary: '#252525',
    pressed: '#171717',
    onPrimary: '#FFFFFF',
    secondary: '#666666',
    inactive: '#A3A3A3',
  },
  dark: {
    mode: 'dark',
    background: '#121212',
    text: '#F5F5F5',
    primary: '#F5F5F5',
    pressed: '#D4D4D4',
    onPrimary: '#171717',
    secondary: '#A3A3A3',
    inactive: '#737373',
  },
} as const;

export function useTheme() {
  return themes[useColorScheme() === 'dark' ? 'dark' : 'light'];
}
