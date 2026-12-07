import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const WORKFLOW = new URL(
  '../.github/workflows/suite-pr176-public-native-validation.yml',
  import.meta.url
);
const EXPECTED_HEAD = 'eecaad3f4d1bd67dfb258e1fc02266f7eaff3f36';
const EXPECTED_BRANCH = 'automation/suite-pr176-public-native-validation-2026-12-07';

test('validates only the owner-triggered public runner branch and exact private Suite PR 176 head', () => {
  const workflow = fs.readFileSync(WORKFLOW, 'utf8');
  assert.match(workflow, /branches:\s*\n\s*- automation\/suite-pr176-public-native-validation-2026-12-07/);
  assert.match(workflow, /github\.actor == 'conz20'/);
  assert.match(workflow, /refs\/heads\/automation\/suite-pr176-public-native-validation-2026-12-07/);
  assert.match(workflow, new RegExp(EXPECTED_HEAD));
  assert.match(workflow, /repository: conz20\/Brightdesk-suite/);
  assert.match(workflow, /path: private-suite/);
});

test('uses only GitHub-hosted runners and a short-lived read-only checkout token', () => {
  const workflow = fs.readFileSync(WORKFLOW, 'utf8');
  assert.match(workflow, /runs-on: macos-latest/);
  assert.doesNotMatch(workflow, /runs-on:\s*self-hosted/);
  assert.match(workflow, /permission-contents: read/);
  assert.match(workflow, /repositories: Brightdesk-suite/);
  assert.match(workflow, /persist-credentials: false/);
  assert.doesNotMatch(workflow, /permission-contents: write/);
  assert.doesNotMatch(workflow, /secrets\.[A-Z0-9_]+\s*\}\}[^\n]*run:/);
});

test('repeats the native validation commands without publishing private diagnostics or artifacts', () => {
  const workflow = fs.readFileSync(WORKFLOW, 'utf8');
  for (const text of [
    'npm ci --no-audit --no-fund',
    'cargo fmt --manifest-path',
    'cargo clippy --manifest-path',
    'cargo test --manifest-path',
    'cargo build --manifest-path',
    'node --check src/main.js',
    'npm run native:build',
    'test/rust-engine.test.mjs',
    'test/embedding-bridge.test.mjs',
    'details withheld'
  ]) {
    assert.ok(workflow.includes(text), 'missing required private validation step: ' + text);
  }
  assert.doesNotMatch(workflow, /actions\/upload-artifact/);
  assert.doesNotMatch(workflow, /--publish\s+(always|onTag|onPublish)/);
  assert.equal(EXPECTED_BRANCH, 'automation/suite-pr176-public-native-validation-2026-12-07');
});
