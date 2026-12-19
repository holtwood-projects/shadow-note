import js from '@eslint/js'
import globals from 'globals'

const eslintConfig = [
  {
    ignores: ['node_modules/**', 'coverage/**', '**/*.test.js', 'jest.*.js'],
  },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': ['warn', { allow: ['warn', 'error', 'log'] }],
      'prefer-const': 'warn',
      'no-var': 'error',
    },
  },
]

export default eslintConfig
