import { RuleTester } from 'eslint';
import rule from '../../../lib/rules/eol-last.js';
import preprocess from '../../helpers/preprocess.js';

new RuleTester().run('eol-last', rule, preprocess({
  valid: [
    {
      code: `{}
`,
      filename: 'package.json',
    },
    {
      code: '{}',
      filename: 'package.json',
      options: ['never'],
    },
  ],
  invalid: [
    {
      code: '{}',
      filename: 'package.json',
      errors: [{
        message: rule.meta.messages.missing,
        type: Object.keys(rule.create())[0],
      }],
      output: `{}
`,
    },
    {
      code: `{}
`,
      filename: 'package.json',
      options: ['never'],
      errors: [{
        message: rule.meta.messages.unexpected,
        type: Object.keys(rule.create())[0],
      }],
      output: '{}',
    },
  ],
}));
