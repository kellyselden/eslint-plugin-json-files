import type { ESLint, Linter, Rule } from 'eslint';

declare const plugin: ESLint.Plugin & {
  meta: {
    name: string;
    version: string;
  };
  rules: {
    'ensure-repository-directory': Rule.RuleModule;
    'ensure-volta-extends': Rule.RuleModule;
    'ensure-workspaces': Rule.RuleModule;
    'eol-last': Rule.RuleModule;
    'no-branch-in-dependencies': Rule.RuleModule;
    'require-engines': Rule.RuleModule;
    'require-license': Rule.RuleModule;
    'require-unique-dependency-names': Rule.RuleModule;
    'restrict-ranges': Rule.RuleModule;
    'sort-package-json': Rule.RuleModule;
    'validate-schema': Rule.RuleModule;
  };
  processors: {
    '.json': Linter.Processor;
    'json': Linter.Processor;
  };
};

export default plugin;
