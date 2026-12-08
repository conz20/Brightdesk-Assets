import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  PRINTING_EXPECTED_SHA,
  classifyWindowsNativeBuildFailure,
  safePrintingStage,
  createPrivatePrintingValidator
} from '../scripts/validate-private-printing.mjs';

const SHA = 'cdc12c5d767aa1ae09d79382adace46ed019a177';

function makeValidator(platform = 'linux', overrides = {}) {
  const calls = [];
  const files = new Map([
    ['/runner/private-printing/.node-version', '26.14.0'],
    ['/runner/private-printing/.swift-version', '6.4.3'],
    ['/runner/private-printing/.powershell-version', '7.7.0'],
    ['/runner/private-printing/native/macos/ipp-printer-discovery.swift', 'import Foundation\\n'],
    ['/runner/private-printing/native/windows/ipp-printer-discovery.cpp', '#include <windows.h>\\n'],
    ['/runner/private-printing/.github/workflows/quality.yml', 'node-version-file: .node-version\\n'],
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

test('Developer Tools workflow validates Printing native helpers on their hosted platforms', () => {
  const workflow = fs.readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  assert.ok(workflow.includes('- name: Validate private Printing PR #6 Node tests on Linux'));
  assert.ok(workflow.includes('Install pinned Swift 6.4.3 using official Swiftly'));
  assert.ok(workflow.includes('- name: Validate private Printing PR #6 native macOS helper'));
  assert.ok(workflow.includes('- name: Validate private Printing PR #6 native Windows helper'));
  assert.ok(workflow.includes('VsDevCmd.bat'));
});

test('public hosted workflow validates exact private Printing PR head with Contents-read-only access on Ubuntu', () => {
  const workflow = fs.readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  assert.ok(workflow.includes('repository: conz20/Brightdesk-Printing'));
  assert.ok(workflow.includes('ref: ' + SHA));
  assert.ok(workflow.includes('path: private-printing'));
  assert.ok(workflow.includes('persist-credentials: false'));
  assert.ok(workflow.includes('permission-contents: read'));
  assert.equal(workflow.includes('permission-contents: write'), false);
  assert.equal(workflow.includes('runs-on: self-hosted'), false);
  const marker = '- name: Validate private Printing PR #6 Node tests on Linux';
  const start = workflow.indexOf(marker);
  const end = workflow.indexOf('\n      - name:', start + marker.length);
  assert.ok(start >= 0);
  const step = workflow.slice(start, end < 0 ? workflow.length : end);
  assert.ok(step.includes("if: matrix.os == 'ubuntu-latest'"));
  assert.ok(step.includes('node scripts/validate-private-printing.mjs'));
  assert.ok(workflow.includes('- name: Validate private Printing PR #6 native macOS helper'));
  assert.ok(workflow.includes('- name: Validate private Printing PR #6 native Windows helper'));
});

test('pins private Printing validation to the exact current PR 6 head', () => {
  assert.equal(PRINTING_EXPECTED_SHA, SHA);
});

test('validates Node runtime and runs the source test suite on Linux', () => {
  const { validator, calls } = makeValidator('linux');
  const result = validator();
  assert.ok(result.includes('node-test-suite'));
  assert.deepEqual(calls.map(x => [x.executable, x.args]), [
    [process.execPath, ['--test', '--test-reporter=tap']]
  ]);
});

test('private Node test failures expose only aggregate TAP diagnostics', () => {
  const tap = [
    'TAP version 13',
    'not ok 3 - PRIVATE_PRINTING_TEST_NAME',
    "  error: 'private assertion body'",
    "  name: 'AssertionError'",
    '  stack: |',
    '    at TestContext.<anonymous> (test/private-printer.test.mjs:88:9)',
    '1..4',
    '# tests 4',
    '# pass 3',
    '# fail 1'
  ].join('\n');
  const { validator } = makeValidator('linux', {
    run: () => ({ status: 1, stdout: tap, stderr: '' })
  });
  let failure;
  try { validator(); } catch (error) { failure = error; }
  assert.ok(failure);
  assert.equal(failure.message, 'printing:node-test-suite-failed');
  assert.equal(failure.safeSummary,
    'Printing Node tests failed; tests=4; passed=3; failed=1; case ordinals: 3; assertion lines: 88; error types: AssertionError; exit=1.');
  assert.doesNotMatch(failure.safeSummary, /PRIVATE_PRINTING_TEST_NAME|private assertion body|private-printer/);
  assert.equal(failure.safeSummary.includes('test/'), false);
});

test('validates Swift 6.4.3 and builds the macOS native discovery helper', () => {
  const { validator, calls } = makeValidator('darwin');
  const result = validator();
  assert.ok(result.includes('macos-native-build'));
  assert.deepEqual(calls.map(x => [x.executable, x.args]), [
    [process.execPath, ['--test', '--test-reporter=tap']],
    ['npm', ['run', 'build:macos-discovery']]
  ]);
});

test('validates PowerShell 7.7.0 and the Windows C++ native helper', () => {
  const { validator, calls } = makeValidator('win32');
  const result = validator();
  assert.ok(result.includes('windows-native-build'));
  assert.deepEqual(calls.map(x => [x.executable, x.args]), [
    [process.execPath, ['--test', '--test-reporter=tap']],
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
    scripts: {
      test: 'node --test',
      'build:macos-discovery': 'bash tools/build-macos-printer-discovery.sh',
      'build:windows-discovery': 'powershell.exe -File tools/build-windows-printer-discovery.ps1'
    }
  }));
  assert.throws(() => wrongScript.validator(), /printing:windows-build-command-mismatch/);
  assert.deepEqual(wrongScript.calls, []);
});


test('classifies Windows native build failures without exposing compiler diagnostics', () => {
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: "fatal error C1083: Cannot open include file: 'winrt/Windows.Foundation.h': No such file or directory" }),
    'windows-winrt-headers-missing'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: "fatal error C1083: Cannot open include file: 'windows.h': No such file or directory" }),
    'windows-sdk-headers-missing'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: "LINK : fatal error LNK1104: cannot open file 'windowsapp.lib'" }),
    'windows-sdk-libraries-missing'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: "native/windows/private.cpp(42): error C2143: syntax error" }),
    'windows-cpp-error-C2143-line-42'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: "C:\\private\\source.cpp(17): error C2065: undeclared identifier" }),
    'windows-cpp-error-C2065-line-17'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: "native/windows/private.obj : error LNK2019: unresolved external symbol" }),
    'windows-link-failed'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ errorCode: 'ENOENT' }),
    'windows-command-not-found'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'Visual Studio could not initialize its x64 compiler environment' }),
    'windows-vs-environment-init-failed'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'Microsoft C++ Build Tools and the Windows SDK are required to build the native Windows printer helper.' }),
    'windows-vswhere-not-found'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The Visual Studio environment did not select an MSVC toolset.' }),
    'windows-vctools-path-missing'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The Visual Studio developer environment did not expose cl.exe.' }),
    'windows-msvc-compiler-not-found'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The Visual Studio developer environment did not expose link.exe.' }),
    'windows-msvc-linker-not-found'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The Visual Studio environment did not select a Windows SDK.' }),
    'windows-sdk-environment-not-selected'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'Visual Studio did not initialize the required x64-hosted, x64-target compiler environment' }),
    'windows-vs-architecture-mismatch'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The selected x64 MSVC compiler is not the compiler on PATH: expected C:\\private\\cl.exe' }),
    'windows-msvc-compiler-path-mismatch'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The selected Windows SDK include directory is not in the compiler search path: C:\\private\\sdk' }),
    'windows-sdk-include-path-missing'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The selected Windows SDK is missing um\\Windows.h.' }),
    'windows-sdk-component-missing'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: 'The Windows printer discovery helper did not start successfully.' }),
    'windows-helper-smoke-test-failed'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stdout: 'BRIGHTDESK_PRINTING_BUILD_STAGE:windows-sdk-verified' }),
    'windows-stage-windows-sdk-verified'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stdout: 'BRIGHTDESK_PRINTING_BUILD_STAGE:native-compile-started\\nBRIGHTDESK_PRINTING_BUILD_STAGE:native-compile-started' }),
    'windows-stage-native-compile-started'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({ stderr: "unclassified private failure at C:\\private\\source" }),
    'windows-native-build-failed'
  );
});

test('Windows native build failure classification returns only safe categories', () => {
  const category = classifyWindowsNativeBuildFailure({
    stderr: "C:\\private\\source\\ipp-printer-discovery.cpp(42): error C2143: private detail"
  });
  assert.match(category, /^windows-[a-z0-9-]+$/i);
  assert.doesNotMatch(category, /private|ipp-printer-discovery/);
});

test('safe Printing stage reporter preserves compiler identifiers but rejects private diagnostics', () => {
  assert.equal(
    safePrintingStage('printing:windows-cpp-error-C2143'),
    'printing:windows-cpp-error-C2143'
  );
  assert.equal(
    safePrintingStage('printing:windows-cpp-error-C2143 C:\\private\\source.cpp'),
    'printing:unknown'
  );
  assert.equal(
    safePrintingStage('C:\\private\\source.cpp'),
    'printing:unknown'
  );
});


test('classifies C2338 by safe Windows Runtime header or project source location only', () => {
  assert.equal(
    classifyWindowsNativeBuildFailure({
      stderr: "C:\\agent\\_work\\private\\experimental\\coroutine(37,1): error C2338: static assertion failed: 'error STL1011: <experimental/coroutine> and /await are deprecated'"
    }),
    'windows-cpp-experimental-coroutine-error-C2338-line-37'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({
      stderr: "C:\\agent\\_work\\private\\winrt\\base.h(37): error C2338: This is only for weak ref support"
    }),
    'windows-cpp-weak-ref-disabled-C2338-line-37'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({
      stderr: "C:\\agent\\_work\\private\\native\\windows\\ipp-printer-discovery.cpp(165): error C2338: static assertion failed"
    }),
    'windows-cpp-source-error-C2338-line-165'
  );
  assert.equal(
    classifyWindowsNativeBuildFailure({
      stderr: "C:\\agent\\_work\\private\\winrt\\Windows.Foundation.h(91): error C2338: static assertion failed"
    }),
    'windows-cpp-winrt-header-error-C2338-line-91'
  );
});

test('public hosted workflow verifies Linux CUPS with a local virtual IPP printer', () => {
  const workflow = fs.readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  const marker = '- name: Verify Linux CUPS queue and IPP capabilities with a virtual printer';
  const start = workflow.indexOf(marker);
  const end = workflow.indexOf('\n      - name:', start + marker.length);
  assert.ok(start >= 0);
  const step = workflow.slice(start, end < 0 ? workflow.length : end);
  assert.ok(step.includes("if: matrix.os == 'ubuntu-latest'"));
  assert.ok(step.includes('ippeveprinter'));
  assert.ok(step.includes('lpadmin'));
  assert.ok(step.includes('ipptool -tv'));
  assert.ok(step.includes('get-printer-attributes.test'));
  assert.ok(step.includes('ipp-versions-supported'));
  assert.ok(step.includes('document-format-supported'));
  assert.ok(step.includes('trap cleanup EXIT'));
});


test('runs exact-head Printing validation in an isolated hosted job with read-only access', () => {
  const workflow = fs.readFileSync(
    new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
    'utf8'
  );
  const start = workflow.indexOf('  printing-exact-head:');
  assert.ok(start >= 0);
  const job = workflow.slice(start);
  assert.ok(job.includes('name: Verify Brightdesk Printing PR #6 on isolated hosted runners'));
  assert.ok(job.includes('runs-on: $' + '{{ matrix.os }}'));
  assert.ok(job.includes('os: [ubuntu-latest, macos-latest, windows-latest]'));
  assert.ok(job.includes('ref: ' + SHA));
  assert.ok(job.includes('repositories: Brightdesk-Printing'));
  assert.ok(job.includes('permission-contents: read'));
  assert.doesNotMatch(job, /permission-[a-z-]+:\s*write/);
  assert.ok(job.includes('persist-credentials: false'));
  assert.ok(job.includes('Validate private Printing PR #6 native macOS helper'));
  assert.ok(job.includes('Validate private Printing PR #6 native Windows helper'));
  assert.ok(job.includes('Verify Linux CUPS queue and IPP capabilities with a virtual printer'));
  assert.ok(job.includes('ippeveprinter -r off'));
  assert.equal(job.includes('needs:'), false);
});
