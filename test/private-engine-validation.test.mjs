import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ENGINE_COMMANDS, createPrivateEngineCommonJsTestScope, createPrivateEngineValidator } from '../scripts/validate-private-engine.mjs';

const HEAD = 'b3707fe5c3990f3e91d89e25df44eadd01591e72';
const HUNSPELL = '15faca15532b34db3106d50f162e5edc2503d6d6';
const HUNSPELL_SOURCES = [
  'affentry.cxx',
  'affixmgr.cxx',
  'csutil.cxx',
  'filemgr.cxx',
  'hashmgr.cxx',
  'hunspell.cxx',
  'hunspelltrace.cxx',
  'hunzip.cxx',
  'phonet.cxx',
  'replist.cxx',
  'suggestmgr.cxx'
];
const HUNSPELL_BUILD_SCRIPT = [
  'let sources = [',
  ...HUNSPELL_SOURCES.map(source => '  "' + source + '",'),
  '];',
  '.std("c++14")',
  '.compile("brightdesk_hunspell_1_7_6");'
].join('\\n');

function makeValidator(overrides = {}) {
  const calls = [];
  const files = new Map([
    ['/runner/private-engine/.node-version', '26.14.0'],
    ['/runner/private-engine/.nvmrc', '26.14.0'],
    ['/runner/private-engine/Cargo.lock', '# test lockfile\\n'],
    ['/runner/private-engine/crates/brightdesk-language-engine/build.rs', HUNSPELL_BUILD_SCRIPT],
    ['/runner/private-engine/crates/brightdesk-language-engine/src/lib.rs', 'pub const HUNSPELL_VERSION: &str = "1.7.6";'],
    ['/runner/private-engine/THIRD_PARTY_NOTICES.md', '## Hunspell 1.7.6\\n' + HUNSPELL],
    ...HUNSPELL_SOURCES.map(source => [
      '/runner/private-engine/vendor/hunspell/src/hunspell/' + source,
      '/* pinned Hunspell source fixture */'
    ]),
    ['/runner/private-engine/scripts/verify-build-prerequisites.js', [
      "const EXPECTED_NODE = '26.14.0';",
      "const EXPECTED_RUST = '1.100.1';",
      "const EXPECTED_HUNSPELL = '15faca15532b34db3106d50f162e5edc2503d6d6';",
      "if (process.versions.node !== EXPECTED_NODE)",
      "run('rustc', ['--version'])",
      "run('cargo', ['--version'])",
      "fs.statSync('Cargo.lock')",
      "run('git', ['ls-files', '--error-unmatch', 'Cargo.lock'])",
      "run('git', ['-C', 'vendor/hunspell', 'rev-parse', 'HEAD'])"
    ].join('\\n')],
    ['/runner/private-engine/rust-toolchain.toml', '[toolchain]\\nchannel = "1.100.1"\\n']
  ]);
  const readHead = (root, target) => target ? HUNSPELL : HEAD;
  const validator = createPrivateEngineValidator({
    rootDirectory: '/runner/private-engine',
    nodeVersion: 'v26.14.0',
    rustcVersion: 'rustc 1.100.1 (test)',
    cargoVersion: 'cargo 1.100.1 (test)',
    readHead,
    readFileContents: file => files.get(String(file).replace(/\\/g, '/')) ?? '',
    isCargoLockTracked: () => true,
    run: (directory, executable, args) => { calls.push({directory,executable,args}); return 0; },
    ...overrides
  });
  return {validator,calls,files};
}

test('creates and cleans a temporary CommonJS scope inside the private Engine checkout', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'brightdesk-engine-commonjs-'));
  try {
    const cleanup = createPrivateEngineCommonJsTestScope(root);
    const manifest = path.join(root, 'package.json');
    assert.deepEqual(JSON.parse(fs.readFileSync(manifest, 'utf8')), { type: 'commonjs' });
    cleanup();
    assert.equal(fs.existsSync(manifest), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('preserves an existing private Engine package manifest', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'brightdesk-engine-existing-package-'));
  const manifest = path.join(root, 'package.json');
  const original = JSON.stringify({ type: 'module', private: true });
  try {
    fs.writeFileSync(manifest, original, 'utf8');
    const cleanup = createPrivateEngineCommonJsTestScope(root);
    assert.equal(fs.readFileSync(manifest, 'utf8'), original);
    cleanup();
    assert.equal(fs.readFileSync(manifest, 'utf8'), original);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('validates exact Engine source, Rust/Node selectors and native Linux qualification commands', () => {
  const {validator,calls}=makeValidator();
  assert.equal(validator(),true);
  assert.deepEqual(calls.map(x=>[x.executable,x.args]),ENGINE_COMMANDS.map(x=>[x.executable,[...x.args]]));
  assert.ok(calls.every(x=>x.directory==='/runner/private-engine'));
});

test('reports a sanitised identifier for a failed Engine command', () => {
  const failed = makeValidator({
    run: () => ({ status: 1, failureStage: 'hunspell-upstream-build-source-list' })
  });
  assert.throws(() => failed.validator(), /engine:hunspell-upstream-build-source-list/);
});

test('fails closed when the pinned Hunspell source list or build contract drifts', () => {
  const wrongSource = makeValidator();
  wrongSource.files.set(
    '/runner/private-engine/crates/brightdesk-language-engine/build.rs',
    HUNSPELL_BUILD_SCRIPT.replace('"suggestmgr.cxx"', '"unapproved.cxx"')
  );
  assert.throws(() => wrongSource.validator(), /engine:hunspell-build-contract-mismatch/);
});

test('fails closed when an expected pinned Hunspell source file is missing', () => {
  const missingSource = makeValidator();
  missingSource.files.delete('/runner/private-engine/vendor/hunspell/src/hunspell/suggestmgr.cxx');
  assert.throws(() => missingSource.validator(), /engine:hunspell-source-file-missing/);
});

test('fails closed when the private build-prerequisite contract drifts from approved checks', () => {
  const changed = makeValidator();
  changed.files.set(
    '/runner/private-engine/scripts/verify-build-prerequisites.js',
    "const EXPECTED_NODE = '24.22.2';"
  );
  assert.throws(() => changed.validator(), /engine:prerequisite-contract-mismatch/);
});

test('fails closed when the Engine checkout or Hunspell submodule is not the reviewed commit', () => {
  const calls=[];
  const badRoot=makeValidator({readHead:()=> '0'.repeat(40),run:()=>{calls.push('run');return 0;}});
  assert.throws(()=>badRoot.validator(),/engine:revision-mismatch/);
  const badSubmodule=makeValidator({readHead:(root,target)=>target?'0'.repeat(40):HEAD,run:()=>{calls.push('run');return 0;}});
  assert.throws(()=>badSubmodule.validator(),/engine:selector-or-submodule-mismatch/);
  assert.deepEqual(calls,[]);
});

test('fails closed when Node or Rust runtime versions differ', () => {
  assert.throws(()=>makeValidator({nodeVersion:'v24.22.2'}).validator(),/engine:node-runtime-mismatch/);
  assert.throws(()=>makeValidator({rustcVersion:'rustc 1.99.1 (test)'}).validator(),/engine:rust-runtime-mismatch/);
  assert.throws(()=>makeValidator({cargoVersion:'cargo 1.99.1 (test)'}).validator(),/engine:rust-runtime-mismatch/);
});

test('fails closed with a precise reason when Cargo.lock is absent or untracked', () => {
  const missingLock = makeValidator();
  missingLock.files.delete('/runner/private-engine/Cargo.lock');
  assert.throws(() => missingLock.validator(), /engine:cargo-lock-missing/);

  const untrackedLock = makeValidator({ isCargoLockTracked: () => false });
  assert.throws(() => untrackedLock.validator(), /engine:cargo-lock-not-tracked/);
});

test('does not attempt external dictionary downloads or the real-dictionary smoke test', () => {
  assert.equal(ENGINE_COMMANDS.some(x=>x.args.some(arg=>/fetch-pinned-en-au-dictionary|run-native-addon-tests/.test(arg))),false);
});
