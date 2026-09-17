// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const globals = require('globals');
const reactNative = require('eslint-plugin-react-native');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'coverage/*', '.expo/*'],
  },
  {
    plugins: { 'react-native': reactNative },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        __DEV__: 'readonly',
        fetch: 'readonly',
        FormData: 'readonly',
        XMLHttpRequest: 'readonly',
        WebSocket: 'readonly',
        navigator: 'readonly',
        alert: 'readonly',
        requestAnimationFrame: 'readonly',
        cancelAnimationFrame: 'readonly',
        ...globals.node,
        ...globals.es2021,
        ...globals.jest,
      },
    },
    rules: {
      'react/prop-types': 0,
      'import/no-unresolved': 0,
      'import/prefer-default-export': 0,
      'react/jsx-props-no-spreading': 0,
      'react/display-name': 'off',
      'no-multiple-empty-lines': ['warn', { max: 2, maxEOF: 1 }],
      'object-curly-spacing': ['warn', 'always'],
      'jsx-quotes': ['warn', 'prefer-double'],
      'array-bracket-spacing': 'off',
      'react/jsx-closing-bracket-location': 'off',
      'react/jsx-wrap-multilines': 'off',
      'no-unused-vars': 'warn',
      'react-native/no-color-literals': 'error',
      'react-native/no-inline-styles': 'warn',
      'react-native/no-unused-styles': 'warn',
      'react-hooks/rules-of-hooks': 'warn',
      'react-hooks/exhaustive-deps': 'off',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/static-components': 'warn',
      'react/jsx-no-undef': 'off',
      indent: ['warn', 2, { SwitchCase: 1 }],
      semi: ['warn', 'always'],
      quotes: ['warn', 'single', { avoidEscape: true, allowTemplateLiterals: true }],
      'no-trailing-spaces': 'warn',
      'eol-last': ['warn', 'always'],
      'comma-dangle': ['warn', 'only-multiline'],
    },
  },
  {
    files: ['**/__test__/**', '**/*.test.{js,jsx}'],
    rules: {
      'react-native/no-inline-styles': 'off',
      'react-native/no-color-literals': 'off',
    },
  },
  {
    files: ['e2e/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.jest,
        device: 'readonly',
        element: 'readonly',
        by: 'readonly',
        waitFor: 'readonly',
        expect: 'readonly',
        detox: 'readonly',
      },
    },
  },
]);
