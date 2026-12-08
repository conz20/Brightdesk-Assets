import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const workflow = readFileSync(
  new URL('../.github/workflows/font-release-candidate-validation.yml', import.meta.url),
  'utf8'
);
const validator = readFileSync(
  new URL('../scripts/validate-font-release-candidate.mjs', import.meta.url),
  'utf8'
);

const expectedSha = 'f156e372a3fbe903b99db4e8a02e87ee4d79851d';
const branch = 'automation/fonts-pr6-release-validation-2026-12-08';

test('Fonts release validation is owner-only and runs only on its dedicated push branch', () => {
  assert.match(workflow, new RegExp('branches:\\s*\\n\\s+- ' + branch));
  assert.match(workflow, /if:\\s*github\\.actor\\s*==\\s*'conz20'\\s*&&\\s*github\\.ref\\s*==\\s*'refs\\/heads\\//);
  assert.match(workflow, /permissions:\\s*\\n\\s+contents:\\s*read/);
  assert.doesNotMatch(workflow, /^\\s*(?:pull_request|pull_request_target|workflow_dispatch|schedule):/m);
});

test('validation uses a standard GitHub-hosted Ubuntu runner with sufficient bounded time', () => {
  assert.match(workflow, /runs-on:\\s*ubuntu-latest/);
  assert.match(workflow, /timeout-minutes:\\s*180/);
  assert.doesNotMatch(workflow, /self-hosted|larger-runner|2xl|4xl/i);
  assert.match(workflow, /cancel-in-progress:\\s*true/);
});

test('the public harness test suite runs before private access is created', () => {
  const publicTests = workflow.indexOf('- name: Test the public validation harness before private access');
  const privateToken = workflow.indexOf('- name: Create short-lived read-only Fonts token');
  assert.ok(publicTests >= 0);
  assert.ok(privateToken > publicTests);
  assert.match(workflow, /run:\\s*npm test/);
});

test('private access is restricted to Fonts Contents read only', () => {
  const start = workflow.indexOf('- name: Create short-lived read-only Fonts token');
  const end = workflow.indexOf('- name: Check out exact Brightdesk Fonts PR #6', start);
  assert.ok(start >= 0 && end > start);
  const tokenStep = workflow.slice(start, end);
  assert.match(tokenStep, /repositories:\\s*Brightdesk-Fonts/);
  assert.match(tokenStep, /permission-contents:\\s*read/);
  assert.doesNotMatch(tokenStep, /permission-[a-z-]+:\\s*write|permission-(?:issues|pull-requests|actions):/);
  assert.match(tokenStep, /actions\\/create-github-app-token@f418cff399f7aef4c2f0ad47e25ca7a6abbdd6fc/);
});

test('private checkout is pinned to the exact reviewed PR head without persisted credentials', () => {
  assert.match(workflow, new RegExp('ref:\\s*' + expectedSha));
  assert.match(workflow, /repository:\\s*conz20\\/Brightdesk-Fonts/);
  assert.match(workflow, /token:\\s*\\$\\{\\{\\s*steps\\.private-read\\.outputs\\.token\\s*\\}\\}/);
  assert.match(workflow, /persist-credentials:\\s*false/);
  assert.match(validator, new RegExp(expectedSha));
});

test('validator checks the exact revision, approved Node version and only pinned release submodules', () => {
  assert.match(validator, /git.*rev-parse.*HEAD/);
  assert.match(validator, /v26\\.14\\.0/);
  for (const source of ['vendor/google-fonts', 'vendor/microsoft-cascadia-code', 'vendor/microsoft-skeena']) {
    assert.ok(validator.includes(source), 'missing pinned 0.1.0 source: ' + source);
  }
  assert.match(validator, /submodule.*update.*--init.*--depth.*1/);
  assert.doesNotMatch(validator, /submodule.*--recursive/);
});

test('validator runs full repository and release-specific checks, then builds the real package', () => {
  for (const command of [
    "['ci', '--no-audit', '--no-fund']",
    "['run', 'check:node']",
    "['run', 'check']",
    "['test']",
    "['run', 'check:release']",
    "['run', 'test:release']",
    "['scripts/import-release-0.1.0.mjs']",
    "['run', 'verify:release-generated']",
    "['run', 'verify']"
  ]) assert.ok(validator.includes(command), 'missing release validation command: ' + command);
  assert.match(validator, /120 \\* 60 \\* 1000/);
  assert.match(validator, /1900/);
  assert.match(validator, /packageBytes/);
});

test('private package files and generated diagnostics are not published or retained', () => {
  assert.match(workflow, /node scripts\\/validate-font-release-candidate\\.mjs/);
  assert.doesNotMatch(workflow, /upload-artifact|create-release|publish|deploy/i);
  assert.match(validator, /stdio:\\s*\\['ignore', 'pipe', 'pipe'\\]/);
  assert.match(validator, /Private diagnostics withheld/);
  assert.match(validator, /rmSync\\(GENERATED_ROOT, \\{ recursive: true, force: true \\}\\)/);
  assert.doesNotMatch(validator, /GITHUB_TOKEN|BRIGHTDESK_GITHUB_APP_PRIVATE_KEY|console\\.(?:log|error)\\([^)]*stderr/);
});
