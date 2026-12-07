import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const PRINTING_EXPECTED_SHA = 'd57f525f9f8b559db10694024b2a587994093adb';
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
  return result.error || result.status !== 0 ? 1 : 0;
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

    if (run(rootDirectory, process.execPath, ['--test'], 'node-test-suite') !== 0) {
      throw new Error('printing:node-test-suite-failed');
    }
    completed.push('node-test-suite');

    if (platform === 'darwin') {
      if (run(rootDirectory, 'npm', ['run', 'build:macos-discovery'], 'macos-native-build') !== 0) {
        throw new Error('printing:macos-native-build-failed');
      }
      completed.push('macos-native-build');
    } else if (platform === 'win32') {
      if (run(rootDirectory, 'pwsh', [
        '-NoProfile',
        '-Command',
        'npm run build:windows-discovery'
      ], 'windows-native-build') !== 0) {
        throw new Error('printing:windows-native-build-failed');
      }
      completed.push('windows-native-build');
    }
    return completed;
  };
}

const modulePath = pathToFileURL(process.argv[1] ?? '').href;
if (process.argv[1] && import.meta.url === modulePath) {
  const rootDirectory = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'private-printing');
  try {
    const completed = createPrivatePrintingValidator({ rootDirectory })();
    process.stdout.write('Private Printing validation passed: ' + completed.join(', ') + '.\\n');
  } catch (error) {
    const message = String(error?.message ?? '');
    const safeStage = /^printing:[a-z0-9-]+$/.test(message) ? message : 'printing:unknown';
    process.stderr.write('Private Printing validation failed at ' + safeStage + '.\\n');
    process.exitCode = 1;
  }
}
