import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const EXPECTED_HEAD = 'b3707fe5c3990f3e91d89e25df44eadd01591e72';
const EXPECTED_HUNSPELL = '15faca15532b34db3106d50f162e5edc2503d6d6';
const NODE_VERSION = 'v26.14.0';
const RUST_VERSION = '1.100.1';
const HUNSPELL_VERSION = '1.7.6';
const HUNSPELL_SOURCES = Object.freeze([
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
]);

export const ENGINE_COMMANDS = Object.freeze([
  Object.freeze({ stage: 'native-addon-platform-tests', executable: 'node', args: ['--test', '--test-reporter=tap', 'tests/native-addon-platform.test.js'] }),
  Object.freeze({ stage: 'cross-platform-workflow-policy-tests', executable: 'node', args: ['--test', '--test-reporter=tap', 'tests/cross-platform-workflow.test.js'] }),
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

export function createPrivateEngineCommonJsTestScope(rootDirectory) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if (!fs.existsSync(rootDirectory)) return () => {};
  const packagePath = path.join(rootDirectory, 'package.json');
  if (fs.existsSync(packagePath)) return () => {};
  const content = JSON.stringify({ type: 'commonjs' }, null, 2) + '\n';
  try {
    fs.writeFileSync(packagePath, content, { encoding: 'utf8', flag: 'wx', mode: 0o600 });
  } catch (error) {
    if (error?.code === 'EEXIST') return () => {};
    throw error;
  }
  let cleaned = false;
  return function cleanupCommonJsTestScope() {
    if (cleaned) return;
    cleaned = true;
    try {
      if (fs.readFileSync(packagePath, 'utf8') === content) fs.unlinkSync(packagePath);
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
  };
}

function runCommand(directory, executable, args, stage = 'command') {
  const result = spawnSync(executable, args, {
    cwd: directory,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 30 * 60 * 1000,
    maxBuffer: 16 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (!result.error && result.status === 0) return 0;

  // Diagnostics stay in runner memory. Only a fixed, reviewed stage identifier
  // can leave the private validation process.
  if (result.error?.code) {
    const code = String(result.error.code).toLowerCase().replace(/[^a-z0-9-]/g, '');
    return { status: 1, failureStage: (stage + '-process-' + (code || 'error')).replace(/[^a-z0-9-]/g, '-') };
  }
  if (result.signal) {
    const signal = String(result.signal).toLowerCase().replace(/[^a-z0-9-]/g, '');
    return { status: 1, failureStage: (stage + '-process-' + (signal || 'terminated')).replace(/[^a-z0-9-]/g, '-') };
  }
  const diagnostics = [
    result.stdout,
    result.stderr,
    ...(Array.isArray(result.output) ? result.output : [])
  ].filter(Boolean).map(String).join('\\n');
  const failedCase = /not ok\\s+(\\d+)\\b/i.exec(diagnostics);
  if (failedCase && stage.endsWith('-tests')) {
    return { status: 1, failureStage: stage + '-case-' + failedCase[1] + '-failed' };
  }
  if (/ERR_MODULE_NOT_FOUND|Cannot find module|Cannot find package/i.test(diagnostics)) {
    return { status: 1, failureStage: stage + '-module-missing' };
  }
  if (/require is not defined|ERR_REQUIRE_ESM/i.test(diagnostics)) {
    return { status: 1, failureStage: stage + '-module-scope' };
  }
  if (/AssertionError|ERR_TEST_FAILURE/i.test(diagnostics)) {
    return { status: 1, failureStage: stage + '-assertion-failed' };
  }
  return { status: 1, failureStage: /^[a-z0-9-]+$/.test(stage) ? stage + '-failed' : 'command-failed' };
}

export function createPrivateEngineValidator({
  rootDirectory,
  nodeVersion = process.version,
  rustcVersion,
  cargoVersion,
  readHead = gitHead,
  readFileContents = readFile,
  run = runCommand,
  isCargoLockTracked
} = {}) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if (typeof readHead !== 'function' || typeof readFileContents !== 'function' || typeof run !== 'function'
      || (isCargoLockTracked !== undefined && typeof isCargoLockTracked !== 'function')) {
    throw new TypeError('readHead, readFileContents, run and optional isCargoLockTracked callbacks are required.');
  }

  // Resolve versions from the Engine checkout so rustup honours its pinned rust-toolchain.toml.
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

    // Confirm the checked-out upstream prerequisite script still states the same
    // requirements. Execute the checks directly above rather than spawning a second
    // Node process, which was failing inconsistently on the hosted runner.
    const prerequisiteScript = readFileContents(
      path.join(rootDirectory, 'scripts', 'verify-build-prerequisites.js')
    );
    const prerequisiteContract = [
      "const EXPECTED_NODE = '26.14.0';",
      "const EXPECTED_RUST = '1.100.1';",
      "const EXPECTED_HUNSPELL = '" + EXPECTED_HUNSPELL + "';",
      'process.versions.node !== EXPECTED_NODE',
      "run('rustc', ['--version'])",
      "run('cargo', ['--version'])",
      "fs.statSync('Cargo.lock')",
      "run('git', ['ls-files', '--error-unmatch', 'Cargo.lock'])",
      "run('git', ['-C', 'vendor/hunspell', 'rev-parse', 'HEAD'])"
    ];
    if (typeof prerequisiteScript !== 'string' || prerequisiteScript.length === 0
        || prerequisiteContract.some(marker => !prerequisiteScript.includes(marker))) {
      throw new Error('engine:prerequisite-contract-mismatch');
    }

    // Reproduce the upstream Hunspell test's metadata checks directly. The
    // subsequent locked Cargo build remains the real C++ compilation gate.
    const buildScript = readFileContents(
      path.join(rootDirectory, 'crates', 'brightdesk-language-engine', 'build.rs')
    );
    const engineSource = readFileContents(
      path.join(rootDirectory, 'crates', 'brightdesk-language-engine', 'src', 'lib.rs')
    );
    const notices = readFileContents(path.join(rootDirectory, 'THIRD_PARTY_NOTICES.md'));
    const sourceBlock = /let sources = \[([\s\S]*?)\];/.exec(buildScript);
    const actualSources = sourceBlock
      ? [...sourceBlock[1].matchAll(/"([a-z]+\.cxx)"/g)].map(match => match[1])
      : [];
    if (!buildScript.includes('.std("c++14")')
        || !buildScript.includes('.compile("brightdesk_hunspell_1_7_6");')
        || !engineSource.includes('HUNSPELL_VERSION: &str = "' + HUNSPELL_VERSION + '"')
        || !notices.includes('Hunspell ' + HUNSPELL_VERSION)
        || !notices.includes(EXPECTED_HUNSPELL)
        || actualSources.length !== HUNSPELL_SOURCES.length
        || actualSources.some((source, index) => source !== HUNSPELL_SOURCES[index])) {
      throw new Error('engine:hunspell-build-contract-mismatch');
    }
    for (const source of HUNSPELL_SOURCES) {
      const sourcePath = path.join(rootDirectory, 'vendor', 'hunspell', 'src', 'hunspell', source);
      const sourceContents = readFileContents(sourcePath);
      if (typeof sourceContents !== 'string' || sourceContents.length === 0) {
        throw new Error('engine:hunspell-source-file-missing');
      }
    }

    const cleanupCommonJsScope = createPrivateEngineCommonJsTestScope(rootDirectory);
    try {
      for (const command of ENGINE_COMMANDS) {
        const result = run(rootDirectory, command.executable, [...command.args], command.stage);
        if (result === 0 || (result && typeof result === 'object' && result.status === 0)) {
          continue;
        }
        const failureStage = result && typeof result === 'object' ? String(result.failureStage ?? '') : '';
        const safeStage = /^[a-z0-9-]+$/.test(failureStage)
          ? failureStage
          : command.stage + '-failed';
        throw new Error('engine:' + safeStage);
      }
      return true;
    } finally {
      cleanupCommonJsScope();
    }
  };
}

function main() {
  const rootDirectory = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'private-engine');
  try {
    createPrivateEngineValidator({ rootDirectory })();
    process.stdout.write('Private Engine native validation passed.\\n');
  } catch (error) {
    const stage = String(error?.message ?? '');
    const safeStage = /^engine:[a-z0-9-]+$/.test(stage) ? stage : 'engine:unknown';
    console.error('Private Engine validation failed at ' + safeStage + '.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
