import fs from 'node:fs';
import { describe } from '../helpers/mocha.js';
import { expect } from '../helpers/chai.js';
import jsonFiles from '../../lib/index.js';

describe(function() {
  it('exposes TypeScript declarations matching exported rules and processors', function() {
    let pkg = JSON.parse(
      fs.readFileSync(new URL('../../package.json', import.meta.url), 'utf8'),
    );

    expect(pkg.types).to.equal('lib/index.d.ts');

    let dtsPath = new URL(`../../${pkg.types}`, import.meta.url);
    expect(fs.existsSync(dtsPath)).to.equal(true);

    let dts = fs.readFileSync(dtsPath, 'utf8');

    for (let ruleName of Object.keys(jsonFiles.rules)) {
      expect(dts).to.include(`'${ruleName}'`);
    }

    for (let processorName of Object.keys(jsonFiles.processors)) {
      expect(dts).to.include(`'${processorName}'`);
    }
  });
});
