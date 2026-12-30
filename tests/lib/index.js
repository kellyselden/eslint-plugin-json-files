import fs from 'node:fs/promises';
import { describe } from '../helpers/mocha.js';
import { expect } from '../helpers/chai.js';
import jsonFiles from '../../lib/index.js';

describe(function() {
  it('exposes TypeScript declarations matching exported rules and processors', async function() {
    let pkg = JSON.parse(
      await fs.readFile(new URL('../../package.json', import.meta.url), 'utf8'),
    );

    expect(pkg.types).to.equal('lib/index.d.ts');

    let dtsPath = new URL(`../../${pkg.types}`, import.meta.url);
    let dts = await fs.readFile(dtsPath, 'utf8');

    for (let ruleName of Object.keys(jsonFiles.rules)) {
      expect(dts).to.include(`'${ruleName}'`);
    }

    for (let processorName of Object.keys(jsonFiles.processors)) {
      expect(dts).to.include(`'${processorName}'`);
    }
  });
});
