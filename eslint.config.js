import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: ['dist/**', '.astro/**', 'node_modules/**', '.lighthouseci/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs['flat/recommended'],
  {
    files: ['src/**/*.{ts,astro}'],
    languageOptions: {
      globals: globals.browser,
    },
  },
  {
    files: ['astro.config.mjs', 'eslint.config.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
);
