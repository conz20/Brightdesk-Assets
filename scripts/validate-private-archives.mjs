import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const EXPECTED_SHA = 'aa8f5c35a6dd7843a988e66c2763013fc9ae0a19';
const NODE_VERSION = 'v26.14.0';
const PYTHON_VERSION = 'Python 3.15.2';

export const ARCHIVE_COMMANDS = Object.freeze([
  Object.freeze({ stage: 'bash-syntax', executable: 'bash', args: ['-n', 'scripts/brightdesk-archive/sync.sh'] }),
  Object.freeze({ stage: 'archive-sync-test-syntax', executable: 'node', args: ['--check', 'tests/brightdesk-archive-sync.test.js'] }),
  Object.freeze({ stage: 'history-helper-syntax', executable: 'node', args: ['--check', 'scripts/brightdesk-archive/append-version-history.js'] }),
  Object.freeze({ stage: 'version-control-helper-syntax', executable: 'node', args: ['--check', 'scripts/brightdesk-archive/version-control.js'] }),
  Object.freeze({ stage: 'archive-sync-regression-tests', executable: 'node', args: ['--test', 'tests/brightdesk-archive-sync.test.js'] }),
  Object.freeze({ stage: 'archive-history-regression-tests', executable: 'node', args: ['--test', 'tests/brightdesk-archive-history.test.js'] }),
  Object.freeze({ stage: 'archive-version-control-regression-tests', executable: 'node', args: ['--test', 'tests/brightdesk-archive-version-control.test.js'] }),
  Object.freeze({ stage: 'python-regression-tests', executable: 'python3', args: ['-m', 'unittest', 'discover', '-s', 'tests', '-p', 'test_*.py'] })
]);

export function createArchivesCommonJsTestScope(rootDirectory) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if (!fs.existsSync(rootDirectory)) return () => {};
  const packagePath = path.join(rootDirectory, 'package.json');
  if (fs.existsSync(packagePath)) return () => {};
  const content = JSON.stringify({ type: 'commonjs' }, null, 2) + '\n';
  fs.writeFileSync(packagePath, content, { encoding: 'utf8', flag: 'wx', mode: 0o600 });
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

function readGitHead(directory) {
  const result = spawnSync('git', ['-C', directory, 'rev-parse', 'HEAD'], {
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 15_000,
    stdio: ['ignore', 'pipe', 'ignore']
  });
  return result.error || result.status !== 0 ? '' : String(result.stdout ?? '').trim();
}

function readVersionFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8').trim();
  } catch {
    return '';
  }
}

function readPythonVersion() {
  const result = spawnSync('python3', ['--version'], {
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 15_000,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (result.error || result.status !== 0) return '';
  return String(result.stdout || result.stderr || '').trim();
}

function runCommand(directory, executable, args) {
  const captureTests = executable === 'node' && args[0] === '--test';
  const result = spawnSync(executable, args, {
    cwd: directory,
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 15 * 60 * 1000,
    maxBuffer: 12 * 1024 * 1024,
    stdio: captureTests ? ['ignore', 'pipe', 'pipe'] : 'ignore'
  });
  if (result.error || result.status !== 0) {
    if (captureTests) {
      const output = String(result.stdout ?? '') + String(result.stderr ?? '');
      const tests = output.match(/(?:ℹ tests |# tests )(\d+)/)?.[1] ?? 'unknown';
      const failed = output.match(/(?:ℹ fail |# fail )(\d+)/)?.[1]
        ?? String((output.match(/^not ok \d+/gm) ?? []).length);
      const errorCode = String(result.error?.code ?? 'none').replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
      const signal = String(result.signal ?? 'none').replace(/[^A-Z0-9_-]/g, '').slice(0, 24);
      const category = output.includes('ERR_MODULE_NOT_FOUND') || output.includes('Cannot find module')
        ? 'module-not-found'
        : output.includes('ERR_REQUIRE_ESM') || output.includes('require is not defined')
          ? 'module-format'
          : output.includes('AssertionError') || output.includes('not ok ')
            ? 'assertion-failure'
            : output.includes('SyntaxError')
              ? 'syntax-error'
              : output.length ? 'test-runner-error' : 'no-output';
      process.stdout.write('Private Archives JavaScript test summary: ' + tests
        + ' tests; ' + failed + ' failed; category=' + category
        + '; outputBytes=' + output.length + '; exit=' + String(result.status ?? 'null')
        + '; signal=' + signal + '; processError=' + errorCode + '. Raw output withheld.\\n');
    }
    return 1;
  }
  return 0;
}

export function createPrivateArchivesValidator({
  rootDirectory,
  commitSha = EXPECTED_SHA,
  nodeVersion = process.version,
  pythonVersion = readPythonVersion(),
  readHead = readGitHead,
  readVersion = readVersionFile,
  execute = runCommand
} = {}) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if (typeof commitSha !== 'string' || !/^[a-f0-9]{40}$/i.test(commitSha)) {
    throw new TypeError('commitSha must be a valid Git SHA.');
  }
  if (typeof readHead !== 'function' || typeof readVersion !== 'function' || typeof execute !== 'function') {
    throw new TypeError('readHead, readVersion and execute callbacks are required.');
  }

  return function validatePrivateArchives() {
    if (commitSha !== EXPECTED_SHA || readHead(rootDirectory) !== EXPECTED_SHA) {
      throw new Error('archives:revision-mismatch');
    }
    if (nodeVersion !== NODE_VERSION) throw new Error('archives:node-runtime-mismatch');
    if (pythonVersion !== PYTHON_VERSION) throw new Error('archives:python-runtime-mismatch');
    if (readVersion(path.join(rootDirectory, '.node-version')) !== '26.14.0'
        || readVersion(path.join(rootDirectory, '.nvmrc')) !== '26.14.0'
        || readVersion(path.join(rootDirectory, '.python-version')) !== '3.15.2') {
      throw new Error('archives:selector-mismatch');
    }
    const cleanupCommonJsTestScope = createArchivesCommonJsTestScope(rootDirectory);
    try {
      for (const command of ARCHIVE_COMMANDS) {
        if (execute(rootDirectory, command.executable, [...command.args]) !== 0) {
          throw new Error('archives:' + command.stage);
        }
      }
      return true;
    } finally {
      cleanupCommonJsTestScope();
    }
  };
}

function main() {
  const rootDirectory = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'private-archives');
  try {
    createPrivateArchivesValidator({ rootDirectory })();
    process.stdout.write('Private Archives validation passed.\n');
  } catch (error) {
    const stage = String(error?.message ?? '');
    const safeStage = /^archives:[a-z-]+$/.test(stage) ? stage : 'archives:unknown';
    console.error('Private Archives validation failed at ' + safeStage + '.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
