import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRIVATE_NODE_PROJECTS,
  createPrivateNodeProjectsValidator,
  formatSafePrivateFailure
} from '../scripts/validate-private-node-projects.mjs';

const HEADS = {
  'private-common-libs': 'de249c5147bc33b6f8f73b32eee1669a3c8d2a29',
  'private-fonts': '46a1bae54a5f079b648c3b945918d52ea65727d9',
  'private-release-tools': '39e64f9f9c104b7a788240adb01f7d315f137c12',
  'private-localization': '5736d8885f06af50c2a30e50748a8c96b200ba42',
  'private-type-preview': 'c1272076d1ddb98a656adb1ae9a491547e1e394f',
  'private-common-actions': '2277b3b20cc6aafc46b6a6678c2a39c5bc81c0f9',
  'private-notes': '15c129c106a1fb732add321f7cf66dd7616d2363',
  'private-voice': 'ad16ef2ae88370e689d92adc5f0fa8223945df87'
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
    'common-libs', 'common-actions', 'fonts', 'release-tools', 'localization', 'notes', 'type-preview', 'voice'
  ]);
  const actual = calls.map(call => [
    checkoutName(call.directory), call.command, call.args
  ]);
  assert.deepEqual(actual, [
    ['private-common-libs', 'npm', ['ci', '--no-audit', '--no-fund']],
    ['private-common-libs', 'npm', ['run', 'check:node']],
    ['private-common-libs', 'npm', ['run', 'check']],
    ['private-common-libs', 'npm', ['test']],
    ['private-common-actions', 'npm', ['ci', '--no-audit', '--no-fund']],
    ['private-common-actions', 'npm', ['run', 'check:node']],
    ['private-common-actions', 'npm', ['run', 'check']],
    ['private-common-actions', 'npm', ['test']],
    ['private-common-actions', 'npm', ['run', 'verify']],
    ['private-common-actions', 'npm', ['run', 'validate:readme-visuals']],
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
    ['private-notes', 'npm', ['run', 'lock:verify']],
    ['private-notes', 'npm', ['ci', '--no-audit', '--no-fund']],
    ['private-notes', 'npm', ['run', 'verify:licenses']],
    ['private-notes', 'node', ['--test', 'tests/app-catalog.test.js']],
    ['private-notes', 'node', ['--test', '--test-name-pattern=product repository catalogue', 'tests/app-repository-seeds.test.js']],
    ['private-notes', 'node', ['--test', '--test-name-pattern=generated customer copy', 'tests/app-repository-seeds.test.js']],
    ['private-notes', 'node', ['--test', '--test-name-pattern=product repository generation', 'tests/app-repository-seeds.test.js']],
    ['private-notes', 'node', ['--test', 'tests/common-libs-storage.test.js']],
    ['private-notes', 'node', ['--test', 'tests/current-stable-toolchain.test.js']],
    ['private-notes', 'node', ['--test', 'tests/database-service.test.js']],
    ['private-notes', 'node', ['--test', 'tests/database-ui-integration.test.js']],
    ['private-notes', 'node', ['--test', 'tests/dictionary-service-live.test.js']],
    ['private-notes', 'node', ['--test', 'tests/dictionary-service.test.js']],
    ['private-notes', 'node', ['--test', 'tests/file-service.test.js', 'tests/forms-service.test.js', 'tests/forms-ui-integration.test.js', 'tests/formula.test.js', 'tests/installer-agreement.test.js', 'tests/integrated-app-shell.test.js', 'tests/language-service.test.js', 'tests/license-verification.test.js']],
    ['private-notes', 'node', ['--test', 'tests/lists-service.test.js', 'tests/lists-ui-integration.test.js', 'tests/main-product-catalog.test.js', 'tests/motion-integration.test.js', 'tests/node-runtime-setup.test.js', 'tests/nsis-uninstaller-patch.test.js', 'tests/page-layout.test.js', 'tests/planner-service.test.js']],
    ['private-notes', 'node', ['--test', 'tests/planner-ui-integration.test.js', 'tests/rea-bench.test.js', 'tests/release-collector.test.js', 'tests/release-readiness.test.js', 'tests/release-workflows.test.js', 'tests/resource-protection.test.js', 'tests/standalone-downloads.test.js', 'tests/standalone-pages.test.js']],
    ['private-notes', 'node', ['--test', 'tests/todo-service.test.js', 'tests/todo-ui-integration.test.js', 'tests/update-only-network-policy.test.js', 'tests/visual-branding.test.js', 'tests/workspace-service.test.js', 'tests/workspace-ui-integration.test.js']],
    ['private-notes', 'npm', ['run', 'release:preflight']],
    ['private-notes', 'npm', ['audit', '--audit-level=high']],
    ['private-type-preview', 'npm', ['ci', '--no-audit', '--no-fund']],
    ['private-type-preview', 'npm', ['run', 'verify']],
    ['private-voice', 'npm', ['run', 'validate:languages']],
    ['private-voice', 'npm', ['run', 'validate:model-packs']],
    ['private-voice', 'npm', ['test']],
    ['private-voice', 'bash', ['scripts/check-workflow-policy.sh']]
  ]);
  assert.equal(PRIVATE_NODE_PROJECTS.length, 8);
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
    'Brightdesk-Common-Actions',
    'Brightdesk-Notes',
    'Brightdesk-Voice',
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
test('pins the private Node project validator to the merged Voice main snapshot', async () => {
  const { readFileSync } = await import('node:fs');
  const validator = readFileSync(
    new URL('../scripts/validate-private-node-projects.mjs', import.meta.url),
    'utf8'
  );
  assert.ok(validator.includes("expectedSha: '" + HEADS['private-voice'] + "'"));
});

test('runs Voice Rust validation on the merged Voice main snapshot with the pinned Rust toolchain', async () => {
  const { readFileSync } = await import('node:fs');
  const workflow = readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  assert.ok(workflow.includes('ad16ef2ae88370e689d92adc5f0fa8223945df87'));
  assert.match(workflow, /working-directory:\s*private-voice/);
  assert.match(workflow, /rustc --version \| grep -F 'rustc 1\.100\.1 '/);
  assert.match(workflow, /cargo fmt --all -- --check/);
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test capture --locked/);
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test device_catalog --locked/);
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test device_discovery --locked/);
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test dictation_session --locked/);
  assert.ok(workflow.includes('voice-rust-test-runner.mjs" input_config'));
  const runner = readFileSync(
    new URL('../scripts/voice-rust-test-runner.mjs', import.meta.url),
    'utf8'
  );
  assert.ok(runner.includes("'input_config'"));
  assert.ok(runner.includes('summarizeCargoTestOutput'));
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test recognition_worker --locked/);
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test resample --locked/);
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test speech_rate --locked/);
  assert.match(workflow, /cargo test -p brightdesk-voice-audio --all-features --test spsc_buffer --locked/);
  assert.match(workflow, /cargo test -p brightdesk-voice-core --all-features --test noop_recognizer --locked/);
  assert.match(workflow, /cargo clippy --workspace --all-targets --all-features --locked --message-format=json -- -D warnings/);
  assert.ok(workflow.includes('summarize-voice-clippy.mjs'));
  const clippyReporter = readFileSync(
    new URL('../scripts/summarize-voice-clippy.mjs', import.meta.url),
    'utf8'
  );
  assert.ok(clippyReporter.includes('summarizeCargoJsonOutput'));
  assert.ok(clippyReporter.includes('Private paths and source text withheld.'));
});

test('formats only safe private project and stage identifiers', () => {
  assert.equal(formatSafePrivateFailure(new Error('notes:lockfile-verification')), 'notes:lockfile-verification');
  assert.equal(formatSafePrivateFailure(new Error('/private/path/secret value')), 'unknown-stage');
  assert.equal(formatSafePrivateFailure(new Error('token=secret')), 'unknown-stage');
});

test('refreshes To Do and Workspace lockfiles from exact read-only PR heads on a hosted runner', async () => {
  const { readFileSync } = await import('node:fs');
  const workflow = readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  const tokenStart = workflow.indexOf('- name: Create short-lived read-only private repository token');
  const tokenEnd = workflow.indexOf('- name: Check out the exact private Developer Tools revision');
  const token = workflow.slice(tokenStart, tokenEnd);
  assert.ok(token.includes('Brightdesk-To-Do'));
  assert.ok(token.includes('Brightdesk-Workspace'));
  assert.ok(token.includes('permission-contents: read'));
  assert.ok(!token.includes('permission-contents: write'));
  assert.ok(workflow.includes('131cb820da62a9dbebaeb77b06917ebedd17cee9'));
  assert.ok(workflow.includes('589750c1d5a1f07fc5a967c528312314ca940557'));
  assert.ok(workflow.includes('Refresh To Do Node 26 lockfile'));
  assert.ok(workflow.includes('Refresh Workspace Node 26 lockfile'));
  assert.ok(workflow.includes('npm install --package-lock-only --ignore-scripts'));
  assert.ok(workflow.includes('npm run lock:verify'));
  assert.ok(workflow.includes('npm ci --no-audit --no-fund'));
  assert.ok(workflow.includes('actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9'));
  const artifactStart = workflow.indexOf('- name: Upload verified To Do and Workspace lockfiles and reports');
  assert.ok(artifactStart >= 0);
  const nextStep = workflow.indexOf('\n      - name:', artifactStart + 1);
  const artifactBlock = workflow.slice(artifactStart, nextStep < 0 ? workflow.length : nextStep);
  assert.ok(artifactBlock.includes('retention-days: 2'));
  for (const allowedPath of [
    'private-todo/package-lock.json',
    'private-todo/reports/release/latest.json',
    'private-todo/reports/release/latest.md',
    'private-workspace/package-lock.json',
    'private-workspace/reports/release/latest.json',
    'private-workspace/reports/release/latest.md'
  ]) assert.ok(artifactBlock.includes(allowedPath));
  assert.ok(!/\.log|\.tap|\.env|private-key|token/i.test(artifactBlock));
});
