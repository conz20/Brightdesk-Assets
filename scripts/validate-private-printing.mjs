import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { formatSafePrivateTestSummary, summarizeTapOutput } from './summarize-private-test-output.mjs';

export const PRINTING_EXPECTED_SHA = '5880f069fbfeb1f482f87395d731e68c8587db61';
const NODE_VERSION = 'v26.14.0';
const SWIFT_VERSION = '6.4.3';
const POWERSHELL_VERSION = '7.7.0';

function capture(executable, args, cwd) {
  const result = spawnSync(executable, args, {
    cwd,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 60_000,
    maxBuffer: 2 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (result.error || result.status !== 0) return '';
  return String(result.stdout ?? '') + String(result.stderr ?? '');
}

function readHead(directory) {
  const result = spawnSync('git', ['-C', directory, 'rev-parse', 'HEAD'], {
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 15_000,
    stdio: ['ignore', 'pipe', 'ignore']
  });
  return result.error || result.status !== 0 ? '' : String(result.stdout ?? '').trim();
}

function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return '';
  }
}

function isCompilerAvailable() {
  if (process.platform !== 'win32') return false;
  const result = spawnSync('where.exe', ['cl.exe'], {
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 15_000,
    stdio: ['ignore', 'ignore', 'ignore']
  });
  return !result.error && result.status === 0;
}

export function classifyWindowsNativeBuildFailure(result = {}) {
  const output = String(result.stdout ?? '') + '\n' + String(result.stderr ?? '');
  const errorCode = String(result.errorCode ?? result.error?.code ?? '');

  if (errorCode === 'ENOENT' || /cl\.exe[^\n]*(?:not found|not recognized)/i.test(output)) {
    return 'windows-command-not-found';
  }
  if (/fatal error C1083: Cannot open include file:/i.test(output)
      && /winrt[\\/]/i.test(output)) {
    return 'windows-winrt-headers-missing';
  }
  if (/Visual Studio could not initialize its x64 compiler environment/i.test(output)) {
    return 'windows-vs-environment-init-failed';
  }
  if (/Microsoft C\+\+ Build Tools and the Windows SDK are required/i.test(output)) {
    return 'windows-vswhere-not-found';
  }
  if (/The Visual Studio environment did not select an MSVC toolset/i.test(output)) {
    return 'windows-vctools-path-missing';
  }
  if (/The Visual Studio developer environment did not expose cl\.exe/i.test(output)) {
    return 'windows-msvc-compiler-not-found';
  }
  if (/The Visual Studio developer environment did not expose link\.exe/i.test(output)) {
    return 'windows-msvc-linker-not-found';
  }
  if (/The Visual Studio environment did not select a Windows SDK/i.test(output)) {
    return 'windows-sdk-environment-not-selected';
  }
  if (/Visual Studio did not initialize the required x64-hosted, x64-target compiler environment/i.test(output)) {
    return 'windows-vs-architecture-mismatch';
  }
  if (/Visual Studio C\+\+ Build Tools \(x64\) were not found|VsDevCmd\.bat was not found/i.test(output)) {
    return 'windows-vs-installation-incomplete';
  }
  if (/The selected x64 MSVC compiler is not the compiler on PATH/i.test(output)) {
    return 'windows-msvc-compiler-path-mismatch';
  }
  if (/The selected x64 MSVC linker is not the linker on PATH/i.test(output)) {
    return 'windows-msvc-linker-path-mismatch';
  }
  if (/The selected Windows SDK include directory is not in the compiler search path/i.test(output)) {
    return 'windows-sdk-include-path-missing';
  }
  if (/The selected x64 Windows SDK library directory is not in the linker search path/i.test(output)) {
    return 'windows-sdk-library-path-missing';
  }
  if (/The selected Windows SDK is missing/i.test(output)) {
    return 'windows-sdk-component-missing';
  }
  if (/The Windows printer discovery helper did not start successfully/i.test(output)) {
    return 'windows-helper-smoke-test-failed';
  }
  if (/The Windows native printer discovery and WSD pairing helper did not compile/i.test(output)) {
    return 'windows-cpp-compile-failed';
  }
  if (/fatal error C1083: Cannot open include file:\s*['"](?:windows|winspool|windns)\.h['"]/i.test(output)) {
    return 'windows-sdk-headers-missing';
  }
  if (/LNK1104: cannot open file\s+['"](?:windowsapp|winspool|dnsapi)\.lib['"]/i.test(output)) {
    return 'windows-sdk-libraries-missing';
  }
  if (/\b(?:fatal )?error C\d{4}\b/i.test(output)) {
    const diagnostic = /(?:^|[\r\n])(.+?)\((\d+)(?:,\d+)?\):\s*(?:fatal )?error (C\d{4})\b[^\r\n]*/i.exec(output);
    const compilerError = diagnostic?.[3]
      ?? /\b(?:fatal )?error (C\d{4})\b/i.exec(output)?.[1];
    const sourcePath = diagnostic?.[1]?.trim() ?? '';
    const fileName = sourcePath.replace(/\\/g, '/').split('/').pop()?.toLowerCase() ?? '';
    const lineSuffix = diagnostic ? '-line-' + diagnostic[2] : '';

    if (compilerError?.toUpperCase() === 'C2338' && fileName === 'coroutine'
        && /STL1011|deprecated[\s\S]{0,180}\/await|\/await[\s\S]{0,180}deprecated/i.test(output)) {
      return 'windows-cpp-experimental-coroutine-error-C2338' + lineSuffix;
    }
    if (compilerError?.toUpperCase() === 'C2338' && fileName === 'base.h'
        && /weak ref(?:erence)? support|weak refs? (?:are )?not supported/i.test(output)) {
      return 'windows-cpp-weak-ref-disabled-C2338' + lineSuffix;
    }
    if (compilerError?.toUpperCase() === 'C2338' && fileName === 'ipp-printer-discovery.cpp') {
      return 'windows-cpp-source-error-C2338' + lineSuffix;
    }
    if (compilerError?.toUpperCase() === 'C2338' && fileName === 'windows.foundation.h') {
      return 'windows-cpp-winrt-header-error-C2338' + lineSuffix;
    }
    if (compilerError?.toUpperCase() === 'C2338' && fileName.endsWith('.h')) {
      return 'windows-cpp-header-error-C2338' + lineSuffix;
    }
    return compilerError
      ? 'windows-cpp-error-' + compilerError.toUpperCase() + lineSuffix
      : 'windows-cpp-compile-failed';
  }
  if (/\berror LNK\d{4}\b/i.test(output)) {
    return 'windows-link-failed';
  }
  const buildStages = [...output.matchAll(/BRIGHTDESK_PRINTING_BUILD_STAGE:([a-z0-9-]+)/gi)];
  const lastBuildStage = buildStages.at(-1)?.[1]?.toLowerCase();
  if (lastBuildStage) {
    return 'windows-stage-' + lastBuildStage;
  }
  return 'windows-native-build-failed';
}

function commandPassed(result) {
  return result === 0 || (result !== null && typeof result === 'object' && result.status === 0);
}

function runCommand(directory, executable, args) {
  const result = spawnSync(executable, args, {
    cwd: directory,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 30 * 60 * 1000,
    maxBuffer: 8 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (!result.error && result.status === 0) return 0;
  return {
    status: Number.isInteger(result.status) ? result.status : -1,
    errorCode: result.error?.code ?? '',
    stdout: String(result.stdout ?? ''),
    stderr: String(result.stderr ?? '')
  };
}

function gitHead(directory) {
  const result = spawnSync('git', ['-C', directory, 'rev-parse', 'HEAD'], {
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 15_000,
    stdio: ['ignore', 'pipe', 'ignore']
  });
  return result.error || result.status !== 0 ? '' : String(result.stdout ?? '').trim();
}

function majorMinorPatch(text) {
  const match = /\b(\d+\.\d+\.\d+)\b/.exec(String(text ?? ''));
  return match?.[1] ?? '';
}

export function createPrivatePrintingValidator({
  rootDirectory,
  platform = process.platform,
  nodeVersion = process.version,
  readHead: suppliedReadHead,
  readFileContents = readFile,
  readToolVersion: suppliedReadToolVersion,
  compilerAvailable = isCompilerAvailable,
  run = runCommand
} = {}) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if ((suppliedReadHead !== undefined && typeof suppliedReadHead !== 'function')
      || typeof readFileContents !== 'function'
      || (suppliedReadToolVersion !== undefined && typeof suppliedReadToolVersion !== 'function')
      || typeof compilerAvailable !== 'function'
      || typeof run !== 'function') {
    throw new TypeError('Printing validator callbacks are invalid.');
  }

  const readHead = suppliedReadHead ?? gitHead;
  const readToolVersion = suppliedReadToolVersion ?? (tool =>
    capture(tool === 'powershell' ? 'pwsh' : tool, ['--version'], rootDirectory));

  return function validatePrivatePrinting() {
    if (readHead(rootDirectory) !== PRINTING_EXPECTED_SHA) {
      throw new Error('printing:revision-mismatch');
    }
    if (nodeVersion !== NODE_VERSION) {
      throw new Error('printing:node-runtime-mismatch');
    }

    const nodeSelector = readFileContents(path.join(rootDirectory, '.node-version')).trim();
    const swiftSelector = readFileContents(path.join(rootDirectory, '.swift-version')).trim();
    const powershellSelector = readFileContents(path.join(rootDirectory, '.powershell-version')).trim();
    if (nodeSelector !== '26.14.0') throw new Error('printing:node-selector-mismatch');
    if (swiftSelector !== SWIFT_VERSION) throw new Error('printing:swift-selector-mismatch');
    if (powershellSelector !== POWERSHELL_VERSION) throw new Error('printing:powershell-selector-mismatch');

    const packageText = readFileContents(path.join(rootDirectory, 'package.json'));
    let packageJson;
    try {
      packageJson = JSON.parse(packageText);
    } catch {
      throw new Error('printing:package-manifest-invalid');
    }
    if (packageJson.engines?.node !== '26.14.0') {
      throw new Error('printing:node-engine-mismatch');
    }
    if (typeof packageJson.scripts?.test !== 'string' || !packageJson.scripts.test.includes('--test')) {
      throw new Error('printing:test-script-mismatch');
    }
    if (typeof packageJson.scripts?.['build:macos-discovery'] !== 'string'
        || !packageJson.scripts['build:macos-discovery'].startsWith('bash tools/build-macos-printer-discovery.sh')) {
      throw new Error('printing:macos-build-command-mismatch');
    }
    if (typeof packageJson.scripts?.['build:windows-discovery'] !== 'string'
        || !packageJson.scripts['build:windows-discovery'].startsWith('pwsh -NoProfile -ExecutionPolicy Bypass -File tools/build-windows-printer-discovery.ps1')) {
      throw new Error('printing:windows-build-command-mismatch');
    }

    const swiftSource = readFileContents(path.join(rootDirectory, 'native', 'macos', 'ipp-printer-discovery.swift'));
    const windowsSource = readFileContents(path.join(rootDirectory, 'native', 'windows', 'ipp-printer-discovery.cpp'));
    if (!swiftSource.trim()) throw new Error('printing:swift-source-missing');
    if (!windowsSource.trim()) throw new Error('printing:windows-source-missing');

    const workflow = readFileContents(path.join(rootDirectory, '.github', 'workflows', 'quality.yml'));
    if (!workflow.includes('node-version-file: .node-version')) {
      throw new Error('printing:workflow-node-selector-mismatch');
    }

    // Reject unsupported or incorrectly provisioned platforms before running
    // any source tests. This keeps a bad host toolchain from doing unnecessary work.
    if (platform === 'darwin') {
      const swiftVersion = readToolVersion('swift');
      if (majorMinorPatch(swiftVersion) !== SWIFT_VERSION) {
        throw new Error('printing:swift-runtime-mismatch');
      }
    } else if (platform === 'win32') {
      const powershellVersion = readToolVersion('powershell');
      if (majorMinorPatch(powershellVersion) !== POWERSHELL_VERSION) {
        throw new Error('printing:powershell-runtime-mismatch');
      }
      if (!compilerAvailable()) {
        throw new Error('printing:windows-compiler-missing');
      }
    } else if (platform !== 'linux') {
      throw new Error('printing:unsupported-validation-platform');
    }

    const completed = [];
    if (platform === 'darwin') {
      const swiftVersion = readToolVersion('swift');
      if (majorMinorPatch(swiftVersion) !== SWIFT_VERSION) {
        throw new Error('printing:swift-runtime-mismatch');
      }
    } else if (platform === 'win32') {
      const powershellVersion = readToolVersion('powershell');
      if (majorMinorPatch(powershellVersion) !== POWERSHELL_VERSION) {
        throw new Error('printing:powershell-runtime-mismatch');
      }
      if (!compilerAvailable()) {
        throw new Error('printing:windows-compiler-missing');
      }
    } else if (platform !== 'linux') {
      throw new Error('printing:unsupported-validation-platform');
    }

    const nodeTestResult = run(rootDirectory, process.execPath, ['--test', '--test-reporter=tap'], 'node-test-suite');
    if (!commandPassed(nodeTestResult)) {
      const safeSummary = formatSafePrivateTestSummary(
        summarizeTapOutput(String(nodeTestResult?.stdout ?? '') + '\n' + String(nodeTestResult?.stderr ?? '')),
        Number.isInteger(nodeTestResult?.status) ? nodeTestResult.status : 1,
        'Printing Node tests'
      );
      const failure = new Error('printing:node-test-suite-failed');
      failure.safeSummary = safeSummary;
      throw failure;
    }
    completed.push('node-test-suite');

    if (platform === 'darwin') {
      if (!commandPassed(run(rootDirectory, 'npm', ['run', 'build:macos-discovery'], 'macos-native-build'))) {
        throw new Error('printing:macos-native-build-failed');
      }
      completed.push('macos-native-build');
    } else if (platform === 'win32') {
      const buildResult = run(rootDirectory, 'pwsh', [
        '-NoProfile',
        '-Command',
        'npm run build:windows-discovery'
      ], 'windows-native-build');
      if (!commandPassed(buildResult)) {
        throw new Error('printing:' + classifyWindowsNativeBuildFailure(buildResult));
      }
      completed.push('windows-native-build');
    }
    return completed;
  };
}

export function safePrintingStage(message) {
  const value = String(message ?? '');
  return /^printing:[a-z0-9-]+$/i.test(value) ? value : 'printing:unknown';
}

const modulePath = pathToFileURL(process.argv[1] ?? '').href;
if (process.argv[1] && import.meta.url === modulePath) {
  const rootDirectory = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'private-printing');
  try {
    const completed = createPrivatePrintingValidator({ rootDirectory })();
    process.stdout.write('Private Printing validation passed: ' + completed.join(', ') + '.\\n');
  } catch (error) {
    if (typeof error?.safeSummary === 'string') {
      process.stderr.write(error.safeSummary + '\\n');
    }
    const message = String(error?.message ?? '');
    const safeStage = safePrintingStage(message);
    process.stderr.write('Private Printing validation failed at ' + safeStage + '.\\n');
    process.exitCode = 1;
  }
}
