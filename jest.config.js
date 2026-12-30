module.exports = {
  preset: '@react-native/jest-preset',
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
  collectCoverageFrom: ['App.tsx', 'src/**/*.{ts,tsx}'],
  transform: {
    '^.+\\.jsx$': 'babel-jest',
  },
};
