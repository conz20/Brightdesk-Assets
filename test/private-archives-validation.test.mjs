import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { ARCHIVE_COMMANDS, createPrivateArchivesValidator } from '../scripts/validate-private-archives.mjs';

const SHA = '6e719bd20cb0736ff0a535e386da0a0335d3d22c';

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
