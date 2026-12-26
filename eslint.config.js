import {
  defineConfig,
} from 'eslint/config';

import config from '@kellyselden/eslint-config';
import eslintPlugin from 'eslint-plugin-eslint-plugin';

export default defineConfig([
  config,
  eslintPlugin.configs.recommended,
  {
    ...config.find(c => c.name === 'mocha/recommended'),
    files: [
      'tests/**/*.js',
    ],
  },
]);
