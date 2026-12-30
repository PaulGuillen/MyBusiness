const external = [
  'firebase',
  'firebase/**',
  '@react-native-firebase/**',
  '@react-native-async-storage/**',
  'react-native-keychain',
  'axios',
  '**/data/**',
  '**/di/**',
  '@/core/firebase/**',
  '@/core/storage/**',
  '@/core/network/**',
];
const restrict = patterns => ({
  'no-restricted-imports': ['error', { patterns }],
});
module.exports = {
  root: true,
  extends: '@react-native',
  ignorePatterns: ['coverage/', 'android/', 'ios/'],
  overrides: [
    {
      files: ['**/*.ts', '**/*.tsx'],
      rules: {
        '@typescript-eslint/no-explicit-any': 'error',
        '@typescript-eslint/ban-ts-comment': 'error',
      },
    },
    {
      files: ['src/features/*/domain/**/*'],
      rules: restrict([
        ...external,
        '**/presentation/**',
        'react*',
        'react-native/**',
        '@react*/**',
        'zustand*',
        'zustand/**',
        '@tanstack/**',
        '@/designSystem/**',
        '@/app/**',
        '@/features/**',
      ]),
    },
    {
      files: ['src/features/*/presentation/**/*'],
      rules: restrict([...external, '@/app/**']),
    },
    {
      files: ['src/features/*/data/**/*'],
      rules: restrict(['**/presentation/**', '@/app/**', '@/designSystem/**']),
    },
    {
      files: ['src/designSystem/**/*'],
      rules: restrict(['@/features/**', '@/app/**', '**/features/**']),
    },
    { files: ['__tests__/**/*'], env: { jest: true } },
  ],
};
