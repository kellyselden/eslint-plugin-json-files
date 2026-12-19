import { RuleTester } from 'eslint';
import rule from '../../../lib/rules/require-license.js';
import preprocess from '../../helpers/preprocess.js';

new RuleTester().run('require-license', rule, preprocess({
  valid: [
    {
      code: '{ "license": "MIT" }',
      filename: 'package.json',
    },
    {
      code: '{ "license": "UNLICENSED" }',
      filename: 'package.json',
      options: ['allow-unlicensed'],
    },
    {
      code: '{}',
      filename: 'not-package.json',
    },
  ],
  invalid: [
    {
      code: '{}',
      filename: 'package.json',
      errors: [{
        message: 'Missing license.',
        type: 'ObjectExpression',
      }],
    },
    {
      code: '{ "license": "UNLICENSED" }',
      filename: 'package.json',
      errors: [{
        message: 'Missing license.',
        type: 'Literal',
      }],
    },
  ],
}));
