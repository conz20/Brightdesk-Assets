import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRIVATE_NODE_PROJECTS,
  createPrivateNodeProjectsValidator
} from '../scripts/validate-private-node-projects.mjs';

const HEADS = {
  'private-common-libs': '017bb2374ab211be4db324005f796bbe0d8e4310',
  'private-fonts': '4c6bcde0020aeae135b8e739a8d76d720dd5db39',
  'private-release-tools': '39e64f9f9c104b7a788240adb01f7d315f137c12',
  'private-localization': '5736d8885f06af50c2a30e50748a8c96b200ba42',
  'private-type-preview': 'e008e865ef33099105290ba72d9cecb16fe8727e'
};

function checkoutName(directory) {
  return directory.split(/[\\/]/).at(-1);
}

test('validates exact private Node project revisions with their reviewed quality commands', () => {
  const calls = [];
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v26.14.0',
    readHead: directory => HEADS[checkoutName(directory)],
    runCommand: (directory, command, args) => {
      calls.push({ directory, command, args });
      return 0;
    }
  });

  assert.deepEqual(validator(), [
    'common-libs', 'fonts', 'release-tools', 'localization', 'type-preview'
  ]);
  const actual = calls.map(call => [
    checkoutName(call.directory), call.command, call.args
  ]);
  assert.deepEqual(actual, [
    ['private-common-libs', 'npm', ['ci', '--no-audit', '--no-fund']],
    ['private-common-libs', 'npm', ['run', 'check:node']],
    ['private-common-libs', 'npm', ['run', 'check']],
    ['private-common-libs', 'npm', ['test']],
    ['private-fonts', 'npm', ['ci', '--no-audit', '--no-fund']],
    ['private-fonts', 'npm', ['run', 'check:node']],
    ['private-fonts', 'npm', ['run', 'check']],
    ['private-fonts', 'npm', ['test']],
    ['private-fonts', 'npm', ['run', 'verify']],
    ['private-release-tools', 'node', ['--check', 'scripts/release-audit-core.mjs']],
    ['private-release-tools', 'node', ['--check', 'scripts/release-audit.mjs']],
    ['private-release-tools', 'node', ['-e', 'JSON.parse(require("node:fs").readFileSync("schemas/release-manifest.schema.json", "utf8"))']],
    ['private-release-tools', 'npm', ['test']],
    ['private-localization', 'npm', ['run', 'check:catalogue']],
    ['private-localization', 'npm', ['test']],
    ['private-type-preview', 'npm', ['ci', '--no-audit', '--no-fund']],
    ['private-type-preview', 'npm', ['run', 'verify']]
  ]);
  assert.equal(PRIVATE_NODE_PROJECTS.length, 5);
});

test('fails closed when a private checkout is not the exact reviewed commit', () => {
  const calls = [];
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v26.14.0',
    readHead: () => '0'.repeat(40),
    runCommand: () => { calls.push('command'); return 0; }
  });

  assert.throws(() => validator(), /revision-mismatch/);
  assert.deepEqual(calls, []);
});

test('fails closed when the hosted Node.js runtime is not the approved version', () => {
  const calls = [];
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v24.22.2',
    readHead: directory => HEADS[checkoutName(directory)],
    runCommand: () => { calls.push('command'); return 0; }
  });

  assert.throws(() => validator(), /node-runtime-mismatch/);
  assert.deepEqual(calls, []);
});

test('stops at the first failed private validation command and reports only a stage identifier', () => {
  let count = 0;
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v26.14.0',
    readHead: directory => HEADS[checkoutName(directory)],
    runCommand: () => (++count === 3 ? 1 : 0)
  });

  assert.throws(() => validator(), /common-libs:syntax-check/);
  assert.equal(count, 3);
});

test('keeps private checkouts pinned to exact PR heads with Contents-read-only access on Ubuntu', async () => {
  const { readFileSync } = await import('node:fs');
  const workflow = readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  const tokenStart = workflow.indexOf('- name: Create short-lived read-only private repository token');
  const tokenEnd = workflow.indexOf('- name: Check out the exact private Developer Tools revision');
  const token = workflow.slice(tokenStart, tokenEnd);
  for (const name of [
    'Brightdesk-Developer-Tools',
    'Brightdesk-Common-Libs',
    'Brightdesk-Fonts',
    'Brightdesk-Release-Tools',
    'Brightdesk-Localization',
    'Brightdesk-Type-Preview',
    'Brightdesk-Archives',
    'Brightdesk-Engine'
  ]) {
    assert.ok(token.includes(name), 'missing scoped repository: ' + name);
  }
  assert.match(token, /permission-contents:\s*read/);
  assert.doesNotMatch(token, /permission-[a-z-]+:\s*write/);
  for (const sha of Object.values(HEADS)) assert.ok(workflow.includes(sha));
  assert.match(workflow, /if: matrix\.os == 'ubuntu-latest'[\s\S]*?validate-private-node-projects\.mjs/);
  assert.match(workflow, /persist-credentials:\s*false/);
});
