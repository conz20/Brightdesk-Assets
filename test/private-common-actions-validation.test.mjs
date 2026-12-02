import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const workflow = readFileSync(
  new URL('../.github/workflows/common-actions-pr14-cross-platform.yml', import.meta.url),
  'utf8'
);
const validator = readFileSync(
  new URL('../scripts/validate-private-common-actions.ps1', import.meta.url),
  'utf8'
);
const expectedSha = '42287ea8c7051829a5822ddf0a72b4325b917f8f';
const branch = 'automation/common-actions-pr14-cross-platform-2026-12-03';

test('validator runs only on owner pushes to its dedicated branch', () => {
  assert.ok(workflow.includes('- ' + branch));
  assert.ok(workflow.includes("if: github.actor == 'conz20' && github.ref == 'refs/heads/" + branch + "'"));
  assert.ok(workflow.includes('permissions:\n  contents: read'));
  assert.doesNotMatch(workflow, /^\s*(?:pull_request|pull_request_target|workflow_dispatch|schedule):/m);
});

test('only standard Linux, Windows and macOS runners are used', () => {
  assert.ok(workflow.includes('os: [ubuntu-latest, windows-latest, macos-latest]'));
  assert.doesNotMatch(workflow, /self-hosted|larger-runner|2xl|4xl/i);
  assert.ok(workflow.includes('fail-fast: false'));
});

test('the public harness passes before the private read token is created', () => {
  const publicTest = workflow.indexOf('- name: Test public validator before private access');
  const token = workflow.indexOf('- name: Create short-lived read-only private repository token');
  assert.ok(publicTest >= 0);
  assert.ok(token > publicTest);
  assert.ok(workflow.includes('run: npm test'));
});

test('private access is limited to Common Actions contents read', () => {
  const start = workflow.indexOf('- name: Create short-lived read-only private repository token');
  const end = workflow.indexOf('- name: Check out exact private Common Actions revision');
  const tokenStep = workflow.slice(start, end);
  assert.ok(tokenStep.includes('repositories: Brightdesk-Common-Actions'));
  assert.ok(tokenStep.includes('permission-contents: read'));
  assert.doesNotMatch(tokenStep, /permission-[a-z-]+:\s*write/);
  assert.ok(tokenStep.includes('actions/create-github-app-token@f418cff399f7aef4c2f0ad47e25ca7a6abbdd6fc'));
  assert.doesNotMatch(workflow, /upload-artifact|BRIGHTDESK_PROJECT_TOKEN/i);
});

test('the private checkout uses the exact reviewed SHA and does not persist credentials', () => {
  assert.ok(workflow.includes('ref: ' + expectedSha));
  assert.ok(workflow.includes('BRIGHTDESK_EXPECTED_SHA: ' + expectedSha));
  assert.ok(workflow.includes('path: private-common-actions'));
  assert.ok(workflow.includes('persist-credentials: false'));
  assert.ok(workflow.includes('token: ${{ steps.private-read.outputs.token }}'));
});

test('all GitHub actions are pinned to reviewed immutable SHAs', () => {
  assert.equal((workflow.match(/actions\/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1/g) ?? []).length, 2);
  assert.ok(workflow.includes('actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce'));
  assert.ok(workflow.includes('actions/create-github-app-token@f418cff399f7aef4c2f0ad47e25ca7a6abbdd6fc'));
});

test('private validation verifies exact commit and Node.js before running all project checks', () => {
  assert.ok(validator.includes(expectedSha));
  assert.ok(validator.includes('git -C $privateRepoPath rev-parse HEAD'));
  assert.ok(validator.includes('v26.14.0'));
  assert.ok(validator.includes("Arguments @('ci', '--ignore-scripts', '--no-audit', '--no-fund')"));
  for (const stage of [
    'check:node','check','test','verify','validate:readme-visuals'
  ]) assert.ok(validator.includes(stage));
});

test('private diagnostics are kept temporary and removed', () => {
  assert.ok(validator.includes('GetTempPath'));
  assert.ok(validator.includes('*> $logPath'));
  assert.ok(validator.includes('Remove-Item -LiteralPath $logPath'));
  assert.ok(validator.includes('Remove-Item -LiteralPath $logDirectory -Recurse -Force'));
  assert.ok(validator.includes('Private diagnostics withheld'));
  assert.doesNotMatch(validator, /Write-Output\s+.*logPath|Get-Content\s+.*logPath|GITHUB_TOKEN|secrets\./);
});
