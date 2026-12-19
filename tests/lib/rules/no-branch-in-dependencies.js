import { RuleTester } from 'eslint';
import rule from '../../../lib/rules/no-branch-in-dependencies.js';
import preprocess from '../../helpers/preprocess.js';

new RuleTester().run('no-branch-in-dependencies', rule, preprocess({
  valid: [
    {
      code: '{ "dependencies": { "lodash": "1.2.3" } }',
      filename: 'package.json',
    },
    {
      code: '{ "devDependencies": { "lodash": "1.2.3" } }',
      filename: 'package.json',
    },
    {
      code: '{ "optionalDependencies": { "lodash": "1.2.3" } }',
      filename: 'package.json',
    },
    {
      code: '{ "foo": { "lodash": "lodash/lodash" } }',
      filename: 'package.json',
    },
    {
      code: '{ "dependencies": { "lodash": "lodash/lodash" } }',
      filename: 'package.json',
      options: [{ keys: ['foo'] }],
    },
    {
      code: '{ "dependencies": { "lodash": "lodash/lodash" } }',
      filename: 'package.json',
      options: [{ ignore: ['lodash'] }],
    },
    {
      code: '{ "dependencies": { "lodash": "lodash/lodash" } }',
      filename: 'not-package.json',
    },
  ],
  invalid: [
    {
      code: '{ "dependencies": { "lodash": "lodash/lodash" } }',
      filename: 'package.json',
      errors: [{
        message: 'Don\'t use branches.',
        type: 'Literal',
      }],
    },
    {
      code: '{ "devDependencies": { "lodash": "lodash/lodash" } }',
      filename: 'package.json',
      errors: [{
        message: 'Don\'t use branches.',
        type: 'Literal',
      }],
    },
    {
      code: '{ "optionalDependencies": { "lodash": "lodash/lodash" } }',
      filename: 'package.json',
      errors: [{
        message: 'Don\'t use branches.',
        type: 'Literal',
      }],
    },
  ],
}));
