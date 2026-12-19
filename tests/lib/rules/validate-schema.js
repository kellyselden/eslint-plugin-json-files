import { RuleTester } from 'eslint';
import rule from '../../../lib/rules/validate-schema.js';
import preprocess from '../../helpers/preprocess.js';
import stripAnsi from 'strip-ansi';
// eslint-disable-next-line n/no-unsupported-features/node-builtins
import { styleText } from 'node:util';

function schema(json) {
  return JSON.stringify({
    '$schema': 'http://json-schema.org/draft-07/schema#',
    ...json,
  });
}

function color(s) {
  // `better-ajv-errors` colors all of its output with `util.styleText`, so
  // ask that same function whether colors are enabled (its own check is
  // `styleText('red', '-') !== '-'`).
  return styleText('red', 'x') === 'x' ? stripAnsi(s) : s;
}

new RuleTester().run('validate-schema', rule, preprocess({
  valid: [
    {
      code: '{"foo":"bar"}',
      options: [{
        schema: schema({
          'type': 'object',
          'properties': {
            'foo': { 'type': 'string' },
          },
        }),
      }],
    },
  ],
  invalid: [
    {
      code: '{"foo":"bar"}',
      options: [{
        schema: schema({
          'type': 'object',
          'not': { 'required': ['foo'] },
        }),
      }],
      errors: [{
        message: color(
          '\x1b[31m\x1b[1mNOT\x1b[22m must NOT be valid\x1b[39m\n\n\x1b[31m\x1b[1m>\x1b[22m\x1b[39m\x1b[90m 1 |\x1b[39m {\x1b[32m"foo"\x1b[39m\x1b[33m:\x1b[39m\x1b[32m"bar"\x1b[39m}\n \x1b[90m   |\x1b[39m \x1b[31m\x1b[1m^^^^^^^^^^^^^\x1b[22m\x1b[39m \x1b[31m\x1b[1m👈🏽  \x1b[95mnot\x1b[31m must NOT be valid\x1b[22m\x1b[39m',
        ),
        type: 'ObjectExpression',
      }],
      output: `{
  "foo": "bar"
}`,
    },
    {
      code: '{"foo":"bar"}',
      options: [{
        schema: schema({
          'type': 'object',
          'not': { 'required': ['foo'] },
        }),
        prettyErrors: false,
      }],
      errors: [{
        message: '#/not must NOT be valid',
        type: 'ObjectExpression',
      }],
      output: `{
  "foo": "bar"
}`,
    },
    {
      code: '{"foo":"bar","bar":"foo"}',
      options: [{
        schema: schema({
          'type': 'object',
          'properties': {
            'foo': {
              'const': 'bar',
            },
          },
          'additionalProperties': false,
        }),
        prettyErrors: false,
        avjFixerOptions: {
          removeAdditional: true,
        },
      }],
      errors: [{
        message: '#/additionalProperties must NOT have additional properties',
        type: 'ObjectExpression',
      }],
      output: `{
  "foo": "bar"
}`,
    },
  ],
}));
