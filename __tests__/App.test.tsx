import React from 'react';
import { AccessibilityInfo, Alert } from 'react-native';
import { render, screen, act, fireEvent } from '@testing-library/react-native';
import { splashDuration } from '@/features/splash';
import App from '../App';

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

beforeEach(() => {
  jest.useFakeTimers();
  jest
    .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
    .mockResolvedValue(true);
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

async function start() {
  render(<App />);
  expect(screen.getByText('MiLocal')).toBeTruthy();
  expect(screen.queryByText('Omitir')).toBeNull();
  await act(async () => {
    jest.advanceTimersByTime(splashDuration);
  });
  expect(screen.getByText('Descubre tu zona')).toBeTruthy();
}

test('shows the splash followed by three onboarding pages', async () => {
  await start();
  fireEvent.press(screen.getByText('Continuar'));
  expect(screen.getByText(/Reserva y pide/)).toBeTruthy();
  fireEvent.press(screen.getByText('Continuar'));
  expect(screen.getByText(/Tu negocio/)).toBeTruthy();
  expect(screen.queryByText('Omitir')).toBeNull();
  expect(screen.getByText('Comenzar')).toBeTruthy();
});

test('skipping opens the last page and leaves account actions pending', async () => {
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  await start();
  fireEvent.press(screen.getByLabelText('Inicia sesión'));
  expect(alert.mock.calls[0]?.[0]).toBe('Inicia sesión');
  fireEvent.press(screen.getByText('Omitir'));
  fireEvent.press(screen.getByText('Comenzar'));
  expect(alert.mock.calls[1]?.[0]).toBe('Comenzar');
});
