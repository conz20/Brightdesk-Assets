import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRIVATE_NODE_PROJECTS,
  createPrivateNodeProjectsValidator
} from '../scripts/validate-private-node-projects.mjs';

const COMMON_LIBS_SHA = '017bb2374ab211be4db324005f796bbe0d8e4310';
const FONTS_SHA = '4c6bcde0020aeae135b8e739a8d76d720dd5db39';

test('validates exact Common Libraries and Fonts revisions with their repository quality commands', () => {
  const calls = [];
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v26.14.0',
    readHead: directory => directory.endsWith('private-common-libs') ? COMMON_LIBS_SHA : FONTS_SHA,
    runNpm: (directory, args) => {
      calls.push({ directory, args });
      return 0;
    }
  });

  assert.deepEqual(validator(), ['common-libs', 'fonts']);
  assert.deepEqual(calls.map(call => call.args), [
    ['ci', '--no-audit', '--no-fund'],
    ['run', 'check:node'],
    ['run', 'check'],
    ['test'],
    ['ci', '--no-audit', '--no-fund'],
    ['run', 'check:node'],
    ['run', 'check'],
    ['test'],
    ['run', 'verify']
  ]);
  assert.ok(calls.every(call =>
    call.directory.endsWith('private-common-libs') || call.directory.endsWith('private-fonts')
  ));
});

test('fails closed when a private checkout is not the exact reviewed commit', () => {
  const calls = [];
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v26.14.0',
    readHead: () => '0'.repeat(40),
    runNpm: () => { calls.push('npm'); return 0; }
  });

  assert.throws(() => validator(), /revision-mismatch/);
  assert.deepEqual(calls, []);
});

test('fails closed when the hosted Node.js runtime is not the approved version', () => {
  const calls = [];
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v24.22.2',
    readHead: () => COMMON_LIBS_SHA,
    runNpm: () => { calls.push('npm'); return 0; }
  });

  assert.throws(() => validator(), /node-runtime-mismatch/);
  assert.deepEqual(calls, []);
});

test('stops at the first failed dependency or quality command without exposing command output', () => {
  let count = 0;
  const validator = createPrivateNodeProjectsValidator({
    rootDirectory: '/runner/work',
    nodeVersion: 'v26.14.0',
    readHead: directory => directory.endsWith('private-common-libs') ? COMMON_LIBS_SHA : FONTS_SHA,
    runNpm: () => (++count === 3 ? 1 : 0)
  });

  assert.throws(() => validator(), /common-libs:syntax-check/);
  assert.equal(count, 3);
});

test('keeps exact private checkouts on standard Ubuntu and Contents-read-only access', async () => {
  const { readFileSync } = await import('node:fs');
  const workflow = readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  const tokenStart = workflow.indexOf('- name: Create short-lived read-only private repository token');
  const tokenEnd = workflow.indexOf('- name: Check out the exact private Developer Tools revision');
  const token = workflow.slice(tokenStart, tokenEnd);
  for (const name of ['Brightdesk-Developer-Tools', 'Brightdesk-Common-Libs', 'Brightdesk-Fonts']) {
    assert.ok(token.includes(name), 'missing scoped repository: ' + name);
  }
  assert.match(token, /permission-contents:\s*read/);
  assert.doesNotMatch(token, /permission-[a-z-]+:\s*write/);
  assert.match(workflow, /ref:\s*017bb2374ab211be4db324005f796bbe0d8e4310/);
  assert.match(workflow, /ref:\s*4c6bcde0020aeae135b8e739a8d76d720dd5db39/);
  assert.match(workflow, /if: matrix\.os == 'ubuntu-latest'[\s\S]*?validate-private-node-projects\.mjs/);
  assert.match(workflow, /persist-credentials:\s*false/);
});
