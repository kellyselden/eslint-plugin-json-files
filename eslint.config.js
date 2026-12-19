import {
  defineConfig,
} from 'eslint/config';

import config from '@kellyselden/eslint-config';

export default defineConfig([
  config,
  {
    ...config.find(c => c.name === 'mocha/recommended'),
    files: [
      'tests/**/*.js',
    ],
  },
]);
