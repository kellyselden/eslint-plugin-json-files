import fs from 'node:fs';

import ensureRepositoryDirectory from './rules/ensure-repository-directory.js';
import ensureVoltaExtends from './rules/ensure-volta-extends.js';
import ensureWorkspaces from './rules/ensure-workspaces.js';
import eolLast from './rules/eol-last.js';
import noBranchInDependencies from './rules/no-branch-in-dependencies.js';
import requireEngines from './rules/require-engines.js';
import requireLicense from './rules/require-license.js';
import requireUniqueDependencyNames from './rules/require-unique-dependency-names.js';
import restrictRanges from './rules/restrict-ranges.js';
import sortPackageJson from './rules/sort-package-json.js';
import validateSchema from './rules/validate-schema.js';
import jsonProcessor from './processors/json.js';

const pkg = JSON.parse(
  fs.readFileSync(new URL('../package.json', import.meta.url)),
);

export default {
  // optional for our current use case but required if we ever want to use
  // -cache and --print-config command line options.
  // https://eslint.org/docs/latest/extend/plugin-migration-flat-config#adding-plugin-meta-information
  meta: {
    name: pkg.name,
    version: pkg.version,
  },

  rules: {
    'ensure-repository-directory': ensureRepositoryDirectory,
    'ensure-volta-extends': ensureVoltaExtends,
    'ensure-workspaces': ensureWorkspaces,
    'eol-last': eolLast,
    'no-branch-in-dependencies': noBranchInDependencies,
    'require-engines': requireEngines,
    'require-license': requireLicense,
    'require-unique-dependency-names': requireUniqueDependencyNames,
    'restrict-ranges': restrictRanges,
    'sort-package-json': sortPackageJson,
    'validate-schema': validateSchema,
  },

  processors: {
    // .json is from previous versions, so we are leaving it in
    // for backward compatibility with < v9 eslint versions
    '.json': jsonProcessor,
    // dot prefix is no longer allowed in eslint v9
    // https://eslint.org/docs/latest/extend/plugin-migration-flat-config#migrating-processors-for-flat-config
    'json': jsonProcessor,
  },
};
