module.exports = {
  preset: 'jest-expo',
  resolver: require.resolve('react-native-reanimated/jest/resolver'),
  transform: {
    '\\.(js|jsx)$': 'babel-jest',
  },
  testPathIgnorePatterns: ['/node_modules/', '/e2e/'],
  transformIgnorePatterns: [
    'node_modules/(?:\\.pnpm/[^/]+/node_modules/(?!(jest-)?react-native|@react-native/.*|react-clone-referenced-element|@react-native-community|expo(nent)?|@expo(nent)?/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|@sentry/.*)|(?!\\.pnpm/)(?!(jest-)?react-native|@react-native/.*|react-clone-referenced-element|@react-native-community|expo(nent)?|@expo(nent)?/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|@sentry/.*))',
  ],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/**/index.{js,jsx}',
    '!src/**/styles.{js,jsx}',
    '!src/**/__test__/**',
  ],
  coveragePathIgnorePatterns: [
    'src/utils',
    'src/constants',
    'src/navigation',
    'src/validations',
    'src/mockData',
    'src/screens/FulfillWish',
  ],
  setupFilesAfterEnv: ['<rootDir>/jest-setup.js'],
  watchPlugins: [
    'jest-watch-typeahead/filename',
    'jest-watch-typeahead/testname',
  ],
  moduleDirectories: [
    'node_modules',
    // add the directory with the test-utils.js file, for example:
    'utils', // a utility folder
    __dirname, // the root directory
  ],
  moduleNameMapper: {
    // Metro uses react-native-svg-transformer to turn `.svg` imports into
    // React components; Jest has no equivalent, so map them to a plain View.
    '\\.svg$': '<rootDir>/src/utils/svgMock.js',
  },
};
