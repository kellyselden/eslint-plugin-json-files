'use strict';

const path = require('path');
const fs = require('fs');

const ensureRepositoryDirectory = require('./rules/ensure-repository-directory');
const ensureVoltaExtends = require('./rules/ensure-volta-extends');
const ensureWorkspaces = require('./rules/ensure-workspaces');
const eolLast = require('./rules/eol-last');
const noBranchInDependencies = require('./rules/no-branch-in-dependencies');
const requireEngines = require('./rules/require-engines');
const requireLicense = require('./rules/require-license');
const requireUniqueDependencyNames = require('./rules/require-unique-dependency-names');
const restrictRanges = require('./rules/restrict-ranges');
const sortPackageJson = require('./rules/sort-package-json');
const validateSchema = require('./rules/validate-schema');
const jsonProcessor = require('./processors/json');

const pkg = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'),
);

const plugin = {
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

module.exports = plugin;
