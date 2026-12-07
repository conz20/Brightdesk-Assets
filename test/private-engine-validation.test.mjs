import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ENGINE_COMMANDS, createPrivateEngineValidator } from '../scripts/validate-private-engine.mjs';

const validatorSource = readFileSync(
  new URL('../scripts/validate-private-engine.mjs', import.meta.url),
  'utf8'
);

const HEAD = 'b3707fe5c3990f3e91d89e25df44eadd01591e72';
const HUNSPELL = '15faca15532b34db3106d50f162e5edc2503d6d6';

function makeValidator(overrides = {}) {
  const calls = [];
  const files = new Map([
    ['/runner/private-engine/.node-version', '26.14.0'],
    ['/runner/private-engine/.nvmrc', '26.14.0'],
    ['/runner/private-engine/Cargo.lock', '# test lockfile\\n'],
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
    runPrerequisite: () => ({ status: 0 }),
    run: (directory, executable, args) => { calls.push({directory,executable,args}); return 0; },
    ...overrides
  });
  return {validator,calls,files};
}

test('validates exact Engine source, Rust/Node selectors and native Linux qualification commands', () => {
  const {validator,calls}=makeValidator();
  assert.equal(validator(),true);
  assert.deepEqual(calls.map(x=>[x.executable,x.args]),ENGINE_COMMANDS.map(x=>[x.executable,[...x.args]]));
  assert.ok(calls.every(x=>x.directory==='/runner/private-engine'));
});

test('runs the Engine prerequisite checker with the exact Node executable running the validator', () => {
  assert.match(
    validatorSource,
    /spawnSync\(process\.execPath,\s*\['scripts\/verify-build-prerequisites\.js'\]/
  );
});

test('reports only a safe prerequisite failure stage when the Engine build gate fails', () => {
  const failed = makeValidator({
    runPrerequisite: () => ({ status: 1, failureStage: 'build-prerequisites-hunspell' })
  });
  assert.throws(() => failed.validator(), /engine:build-prerequisites-hunspell/);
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
