/**
 * @format
 */

import React from 'react';
import { expect, jest, test } from '@jest/globals';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: 'SafeAreaProvider',
  SafeAreaView: 'SafeAreaView',
}));

test('shows the MyBusiness header', async () => {
  let renderer;
  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<App />);
  });
  const header = renderer.root.findByProps({ accessibilityRole: 'header' });
  expect(header.props.children).toBe('MyBusiness');
});
