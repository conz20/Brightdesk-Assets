import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { ARCHIVE_COMMANDS, createArchivesCommonJsTestScope, createPrivateArchivesValidator } from '../scripts/validate-private-archives.mjs';

const SHA = 'aa8f5c35a6dd7843a988e66c2763013fc9ae0a19';
test('public validation workflow and private checkout validator use the same current Archives PR head', () => {
  const validator = fs.readFileSync(new URL('../scripts/validate-private-archives.mjs', import.meta.url), 'utf8');
  const workflow = fs.readFileSync(new URL('../.github/workflows/archives-pr41-validation.yml', import.meta.url), 'utf8');
  const combinedWorkflow = fs.readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  assert.ok(validator.includes("const EXPECTED_SHA = '" + SHA + "'"));
  assert.ok(workflow.includes('ref: ' + SHA));
  assert.ok(combinedWorkflow.includes('repository: conz20/Brightdesk-Archives'));
  assert.ok(combinedWorkflow.includes('ref: ' + SHA));
});


function createValidator(overrides = {}) {
  const calls = [];
  const readValues = new Map([
    [path.join('/runner/private-archives', '.node-version'), '26.14.0'],
    [path.join('/runner/private-archives', '.nvmrc'), '26.14.0'],
    [path.join('/runner/private-archives', '.python-version'), '3.15.2']
  ]);
  const validator = createPrivateArchivesValidator({
    rootDirectory: '/runner/private-archives',
    commitSha: SHA,
    nodeVersion: 'v26.14.0',
    pythonVersion: 'Python 3.15.2',
    readHead: () => SHA,
    readVersion: file => readValues.get(file) ?? '',
    execute: (directory, executable, args) => {
      calls.push({ directory, executable, args });
      return 0;
    },
    ...overrides
  });
  return { validator, calls, readValues };
}

test('dedicated Archives-only workflow is owner-only and reads only the exact private Archives PR head', () => {
  const workflow = fs.readFileSync(
    new URL('../.github/workflows/archives-pr41-validation.yml', import.meta.url),
    'utf8'
  );
  assert.ok(workflow.includes('automation/developer-tools-cross-platform-2026-12-03'));
  assert.ok(workflow.includes("if: github.actor == 'conz20'"));
  assert.ok(workflow.includes('runs-on: ubuntu-latest'));
  assert.ok(workflow.includes('repository: conz20/Brightdesk-Archives'));
  assert.ok(workflow.includes('ref: ' + SHA));
  assert.ok(workflow.includes('permission-contents: read'));
  assert.doesNotMatch(workflow, /permission-contents: write|workflow_dispatch|schedule:/);
  assert.ok(workflow.includes('run: node scripts/validate-private-archives.mjs'));
});


test('validates the exact Archives PR commit, Node/Python selectors and existing quality commands', () => {
  const { validator, calls } = createValidator();
  assert.equal(validator(), true);
  assert.deepEqual(calls.map(item => [item.executable, item.args]), ARCHIVE_COMMANDS.map(item => [item.executable, [...item.args]]));
  assert.ok(calls.every(item => item.directory === '/runner/private-archives'));
});

test('fails closed when the Archives checkout is not the exact reviewed commit', () => {
  const calls = [];
  const validator = createPrivateArchivesValidator({
    rootDirectory: '/runner/private-archives',
    commitSha: SHA,
    nodeVersion: 'v26.14.0',
    pythonVersion: 'Python 3.15.2',
    readHead: () => '0'.repeat(40),
    readVersion: () => '',
    execute: () => { calls.push('execute'); return 0; }
  });
  assert.throws(() => validator(), /archives:revision-mismatch/);
  assert.deepEqual(calls, []);
});

test('fails closed when the Node or Python runtime differs from the approved version', () => {
  assert.throws(() => createValidator({ nodeVersion: 'v24.22.2' }).validator(), /archives:node-runtime-mismatch/);
  assert.throws(() => createValidator({ pythonVersion: 'Python 3.14.0' }).validator(), /archives:python-runtime-mismatch/);
});

test('fails closed when any local version selector differs', () => {
  const { readValues } = createValidator();
  readValues.set(path.join('/runner/private-archives', '.nvmrc'), '24.22.2');
  const bad = createPrivateArchivesValidator({
    rootDirectory: '/runner/private-archives',
    commitSha: SHA,
    nodeVersion: 'v26.14.0',
    pythonVersion: 'Python 3.15.2',
    readHead: () => SHA,
    readVersion: file => readValues.get(file) ?? '',
    execute: () => 0
  });
  assert.throws(() => bad(), /archives:selector-mismatch/);
});

test('stops at the first failed command and reports only the stage identifier', () => {
  let count = 0;
  const validator = createValidator({
    execute: () => (++count === 2 ? 1 : 0)
  }).validator;
  assert.throws(() => validator(), /archives:archive-sync-test-syntax/);
  assert.equal(count, 2);
});

test('does not invoke mirror or restore operations during validation', () => {
  assert.deepEqual(ARCHIVE_COMMANDS[0], {
    stage: 'bash-syntax',
    executable: 'bash',
    args: ['-n', 'scripts/brightdesk-archive/sync.sh']
  });
  assert.equal(ARCHIVE_COMMANDS.some(item => item.executable === 'bash' && item.args[0] !== '-n'), false);
  assert.equal(ARCHIVE_COMMANDS.some(item => item.args.some(arg => /workflow_dispatch|restore|prepare-restore/i.test(arg))), false);
});

test('isolates Archives CommonJS tests from the parent Assets module package scope', () => {
  const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'brightdesk-archive-test-scope-'));
  try {
    const cleanup = createArchivesCommonJsTestScope(temporaryRoot);
    const manifestPath = path.join(temporaryRoot, 'package.json');
    assert.deepEqual(JSON.parse(fs.readFileSync(manifestPath, 'utf8')), { type: 'commonjs' });
    cleanup();
    assert.equal(fs.existsSync(manifestPath), false);
  } finally {
    fs.rmSync(temporaryRoot, { recursive: true, force: true });
  }
});

test('creates and cleans up a CommonJS package scope only inside the temporary Archives checkout', () => {
  const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'brightdesk-archive-test-scope-'));
  try {
    const cleanup = createArchivesCommonJsTestScope(temporaryRoot);
    const packagePath = path.join(temporaryRoot, 'package.json');
    assert.deepEqual(JSON.parse(fs.readFileSync(packagePath, 'utf8')), { type: 'commonjs' });
    cleanup();
    assert.equal(fs.existsSync(packagePath), false);
  } finally {
    fs.rmSync(temporaryRoot, { recursive: true, force: true });
  }
});

test('preserves an existing package manifest when preparing the Archives test scope', () => {
  const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'brightdesk-archive-existing-scope-'));
  const packagePath = path.join(temporaryRoot, 'package.json');
  const original = JSON.stringify({ type: 'module', name: 'existing-package' });
  try {
    fs.writeFileSync(packagePath, original, 'utf8');
    const cleanup = createArchivesCommonJsTestScope(temporaryRoot);
    cleanup();
    assert.equal(fs.readFileSync(packagePath, 'utf8'), original);
  } finally {
    fs.rmSync(temporaryRoot, { recursive: true, force: true });
  }
});
