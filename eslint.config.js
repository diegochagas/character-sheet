import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';
import prettier from 'eslint-config-prettier';

// Flat config for eslint 9. Replaces the airbnb-based .eslintrc.js, which has
// no eslint 9 support; eslint 8 pulled in a vulnerable glob (GHSA-c6wh-w8c3-cv3g).
export default [
  { ignores: ['.next/**', 'node_modules/**', 'out/**'] },
  { settings: { react: { version: 'detect' } } },
  js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  jsxA11y.flatConfigs.recommended,
  importPlugin.flatConfigs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node, ...globals.vitest },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react/jsx-filename-extension': [
        'error',
        { extensions: ['.js', '.jsx'] },
      ],
      'import/no-unresolved': 'off',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      // Same hook rules as the old config; react-hooks 7's React Compiler rules
      // (set-state-in-effect, immutability) would need component refactors.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      // styled-components' default export is also named `styled`.
      'import/no-named-as-default': 'off',
    },
  },
  prettier,
];
