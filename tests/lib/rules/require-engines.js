import { RuleTester } from 'eslint';
import rule from '../../../lib/rules/require-engines.js';
import preprocess from '../../helpers/preprocess.js';

new RuleTester().run('require-engines', rule, preprocess({
  valid: [
    {
      code: '{ "engines": { "node": ">=8" } }',
      filename: 'package.json',
    },
    {
      code: '{ "engines": { "node": ">=8", "npm": ">=5" } }',
      filename: 'package.json',
      options: ['require-npm'],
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
        message: 'Missing engines.',
        type: 'ObjectExpression',
      }],
    },
    {
      code: '{ "engines": {} }',
      filename: 'package.json',
      errors: [{
        message: 'Missing node engine.',
        type: 'ObjectExpression',
      }],
    },
    {
      code: '{ "engines": { "node": ">=8" } }',
      filename: 'package.json',
      options: ['require-npm'],
      errors: [{
        message: 'Missing npm engine.',
        type: 'ObjectExpression',
      }],
    },
    {
      // doesn't error on unexpected engines
      code: '{ "engines": "" }',
      filename: 'package.json',
      errors: [{
        message: 'Missing node engine.',
        type: 'Literal',
      }],
    },
  ],
}));
