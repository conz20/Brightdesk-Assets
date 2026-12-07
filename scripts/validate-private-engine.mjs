import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const EXPECTED_HEAD = 'b3707fe5c3990f3e91d89e25df44eadd01591e72';
const EXPECTED_HUNSPELL = '15faca15532b34db3106d50f162e5edc2503d6d6';
const NODE_VERSION = 'v26.14.0';
const RUST_VERSION = '1.100.1';

export const ENGINE_COMMANDS = Object.freeze([
  Object.freeze({ stage: 'hunspell-upstream-build-tests', executable: 'node', args: ['--test', 'tests/hunspell-upstream-build.test.js'] }),
  Object.freeze({ stage: 'native-addon-platform-tests', executable: 'node', args: ['--test', 'tests/native-addon-platform.test.js'] }),
  Object.freeze({ stage: 'cross-platform-workflow-policy-tests', executable: 'node', args: ['--test', 'tests/cross-platform-workflow.test.js'] }),
  Object.freeze({ stage: 'rust-format-check', executable: 'cargo', args: ['fmt', '--all', '--', '--check'] }),
  Object.freeze({ stage: 'rust-workspace-tests', executable: 'cargo', args: ['test', '--workspace', '--locked'] }),
  Object.freeze({ stage: 'rust-clippy', executable: 'cargo', args: ['clippy', '--workspace', '--all-targets', '--locked', '--', '-D', 'warnings'] }),
  Object.freeze({ stage: 'native-node-api-release-build', executable: 'cargo', args: ['build', '--package', 'brightdesk-language-native', '--release', '--locked'] })
]);

function runCapture(executable, args, cwd) {
  const result = spawnSync(executable, args, {
    cwd,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 60_000,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (result.error || result.status !== 0) return '';
  return String(result.stdout || result.stderr || '').trim();
}

function gitHead(directory, target = null) {
  const args = target
    ? ['-C', directory, '-C', target, 'rev-parse', 'HEAD']
    : ['-C', directory, 'rev-parse', 'HEAD'];
  const result = spawnSync('git', args, {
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
    return fs.readFileSync(filePath, 'utf8').trim();
  } catch {
    return '';
  }
}

function runCommand(directory, executable, args) {
  const result = spawnSync(executable, args, {
    cwd: directory,
    shell: false,
    windowsHide: true,
    timeout: 30 * 60 * 1000,
    stdio: 'ignore'
  });
  return result.error || result.status !== 0 ? 1 : 0;
}

function classifyPrerequisiteFailure(output) {
  const text = String(output ?? '');
  if (text.includes('Node.js') && text.includes(' is required; found ')) return 'build-prerequisites-node';
  if (text.includes('rustc --version')) return 'build-prerequisites-rustc';
  if (text.includes('cargo --version')) return 'build-prerequisites-cargo';
  if (text.includes('Rust and Cargo toolchain')) return 'build-prerequisites-rust-version';
  if (text.includes('Cargo.lock')) return 'build-prerequisites-cargo-lock';
  if (text.includes('vendor/hunspell') || text.includes('vendor\\\\hunspell') || text.includes('Hunspell')) return 'build-prerequisites-hunspell';
  if (text.includes('ENOENT')) return 'build-prerequisites-executable-missing';
  return 'build-prerequisites-unknown';
}

function runBuildPrerequisites(directory) {
  const result = spawnSync(process.execPath, ['scripts/verify-build-prerequisites.js'], {
    cwd: directory,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 60_000,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (result.error || result.status !== 0) {
    return {
      status: 1,
      failureStage: classifyPrerequisiteFailure(
        String(result.stdout ?? '') + '\n' + String(result.stderr ?? '') + '\n' + String(result.error?.message ?? '')
      )
    };
  }
  return { status: 0 };
}

export function createPrivateEngineValidator({
  rootDirectory,
  nodeVersion = process.version,
  rustcVersion,
  cargoVersion,
  readHead = gitHead,
  readFileContents = readFile,
  run = runCommand,
  isCargoLockTracked,
  runPrerequisite = runBuildPrerequisites
} = {}) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if (typeof readHead !== 'function' || typeof readFileContents !== 'function' || typeof run !== 'function'
      || (isCargoLockTracked !== undefined && typeof isCargoLockTracked !== 'function')
      || typeof runPrerequisite !== 'function') {
    throw new TypeError('readHead, readFileContents, run, runPrerequisite and optional isCargoLockTracked callbacks are required.');
  }

  // Resolve tool versions from the Engine checkout so rustup honors its pinned rust-toolchain.toml.
  const actualRustcVersion = rustcVersion ?? runCapture('rustc', ['--version'], rootDirectory);
  const actualCargoVersion = cargoVersion ?? runCapture('cargo', ['--version'], rootDirectory);
  const cargoLockIsTracked = isCargoLockTracked ?? (() =>
    runCapture('git', ['ls-files', '--error-unmatch', 'Cargo.lock'], rootDirectory) === 'Cargo.lock');

  return function validatePrivateEngine() {
    if (readHead(rootDirectory) !== EXPECTED_HEAD) throw new Error('engine:revision-mismatch');
    if (nodeVersion !== NODE_VERSION) throw new Error('engine:node-runtime-mismatch');
    if (!String(actualRustcVersion).startsWith('rustc ' + RUST_VERSION + ' ')
        || !String(actualCargoVersion).startsWith('cargo ' + RUST_VERSION + ' ')) {
      throw new Error('engine:rust-runtime-mismatch');
    }
    if (readFileContents(path.join(rootDirectory, '.node-version')) !== '26.14.0'
        || readFileContents(path.join(rootDirectory, '.nvmrc')) !== '26.14.0'
        || !readFileContents(path.join(rootDirectory, 'rust-toolchain.toml')).includes('channel = "1.100.1"')
        || readHead(rootDirectory, 'vendor/hunspell') !== EXPECTED_HUNSPELL) {
      throw new Error('engine:selector-or-submodule-mismatch');
    }
    const cargoLock = readFileContents(path.join(rootDirectory, 'Cargo.lock'));
    if (typeof cargoLock !== 'string' || cargoLock.length < 1) {
      throw new Error('engine:cargo-lock-missing');
    }
    if (cargoLockIsTracked() !== true) {
      throw new Error('engine:cargo-lock-not-tracked');
    }
    const prerequisite = runPrerequisite(rootDirectory);
    if (!prerequisite || prerequisite.status !== 0) {
      const stage = String(prerequisite?.failureStage ?? '');
      const safeStage = /^build-prerequisites-[a-z-]+$/.test(stage)
        ? stage
        : 'build-prerequisites-unknown';
      throw new Error('engine:' + safeStage);
    }
    for (const command of ENGINE_COMMANDS) {
      if (run(rootDirectory, command.executable, [...command.args]) !== 0) {
        throw new Error('engine:' + command.stage);
      }
    }
    return true;
  };
}

function main() {
  const rootDirectory = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'private-engine');
  try {
    createPrivateEngineValidator({ rootDirectory })();
    process.stdout.write('Private Engine native validation passed.\\n');
  } catch (error) {
    const stage = String(error?.message ?? '');
    const safeStage = /^engine:[a-z-]+$/.test(stage) ? stage : 'engine:unknown';
    console.error('Private Engine validation failed at ' + safeStage + '.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
