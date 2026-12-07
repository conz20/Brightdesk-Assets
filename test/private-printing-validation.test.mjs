import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRINTING_EXPECTED_SHA,
  createPrivatePrintingValidator
} from '../scripts/validate-private-printing.mjs';

const SHA = 'd57f525f9f8b559db10694024b2a587994093adb';

function makeValidator(platform = 'linux', overrides = {}) {
  const calls = [];
  const files = new Map([
    ['/runner/private-printing/.node-version', '26.14.0'],
    ['/runner/private-printing/.swift-version', '6.4.3'],
    ['/runner/private-printing/.powershell-version', '7.7.0'],
    ['/runner/private-printing/package.json', JSON.stringify({
      engines: { node: '26.14.0' },
      scripts: {
        test: 'node --test',
        'build:macos-discovery': 'bash tools/build-macos-printer-discovery.sh',
        'build:windows-discovery': 'pwsh -NoProfile -ExecutionPolicy Bypass -File tools/build-windows-printer-discovery.ps1'
      }
    })]
  ]);
  const validator = createPrivatePrintingValidator({
    rootDirectory: '/runner/private-printing',
    platform,
    nodeVersion: 'v26.14.0',
    readHead: () => SHA,
    readFileContents: file => files.get(String(file).split(String.fromCharCode(92)).join('/')) ?? '',
    readToolVersion: tool => tool === 'swift'
      ? 'Apple Swift version 6.4.3 (test)'
      : 'PowerShell 7.7.0',
    compilerAvailable: () => true,
    run: (directory, executable, args, stage) => {
      calls.push({ directory, executable, args, stage });
      return 0;
    },
    ...overrides
  });
  return { validator, calls, files };
}

test('pins private Printing validation to the exact current PR 6 head', () => {
  assert.equal(PRINTING_EXPECTED_SHA, SHA);
});

test('validates Node runtime and runs the source test suite on Linux', () => {
  const { validator, calls } = makeValidator('linux');
  const result = validator();
  assert.ok(result.includes('node-test-suite'));
  assert.deepEqual(calls.map(x => [x.executable, x.args]), [
    [process.execPath, ['--test']]
  ]);
});

test('validates Swift 6.4.3 and builds the macOS native discovery helper', () => {
  const { validator, calls } = makeValidator('darwin');
  const result = validator();
  assert.ok(result.includes('macos-native-build'));
  assert.deepEqual(calls.map(x => [x.executable, x.args]), [
    [process.execPath, ['--test']],
    ['npm', ['run', 'build:macos-discovery']]
  ]);
});

test('validates PowerShell 7.7.0 and the Windows C++ native helper', () => {
  const { validator, calls } = makeValidator('win32');
  const result = validator();
  assert.ok(result.includes('windows-native-build'));
  assert.deepEqual(calls.map(x => [x.executable, x.args]), [
    [process.execPath, ['--test']],
    ['pwsh', ['-NoProfile', '-Command', 'npm run build:windows-discovery']]
  ]);
});

test('fails closed when the private Printing checkout is not the reviewed commit', () => {
  const { validator, calls } = makeValidator('linux', {
    readHead: () => '0'.repeat(40)
  });
  assert.throws(() => validator(), /printing:revision-mismatch/);
  assert.deepEqual(calls, []);
});

test('fails closed when Swift or PowerShell differs from the approved pin', () => {
  const badSwift = makeValidator('darwin', { readToolVersion: () => 'Apple Swift version 6.3.3' });
  assert.throws(() => badSwift.validator(), /printing:swift-runtime-mismatch/);
  assert.deepEqual(badSwift.calls, []);

  const badPowerShell = makeValidator('win32', { readToolVersion: () => 'PowerShell 7.6.0' });
  assert.throws(() => badPowerShell.validator(), /printing:powershell-runtime-mismatch/);
  assert.deepEqual(badPowerShell.calls, []);
});

test('fails closed when the Windows C++ compiler is unavailable', () => {
  const missingCompiler = makeValidator('win32', { compilerAvailable: () => false });
  assert.throws(() => missingCompiler.validator(), /printing:windows-compiler-missing/);
  assert.deepEqual(missingCompiler.calls, []);
});

test('fails closed when package scripts drift from the pinned PowerShell helper', () => {
  const wrongScript = makeValidator('linux');
  wrongScript.files.set('/runner/private-printing/package.json', JSON.stringify({
    engines: { node: '26.14.0' },
    scripts: { 'build:windows-discovery': 'powershell.exe -File tools/build-windows-printer-discovery.ps1' }
  }));
  assert.throws(() => wrongScript.validator(), /printing:windows-build-command-mismatch/);
  assert.deepEqual(wrongScript.calls, []);
});
