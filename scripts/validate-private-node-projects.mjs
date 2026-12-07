import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const NODE_VERSION = 'v26.14.0';
const COMMON_LIBS_SHA = '017bb2374ab211be4db324005f796bbe0d8e4310';
const FONTS_SHA = '4c6bcde0020aeae135b8e739a8d76d720dd5db39';

export const PRIVATE_NODE_PROJECTS = Object.freeze([
  Object.freeze({
    id: 'common-libs',
    label: 'Common Libraries',
    checkoutPath: 'private-common-libs',
    expectedSha: COMMON_LIBS_SHA,
    commands: Object.freeze([
      Object.freeze(['ci', '--no-audit', '--no-fund']),
      Object.freeze(['run', 'check:node']),
      Object.freeze(['run', 'check']),
      Object.freeze(['test'])
    ])
  }),
  Object.freeze({
    id: 'fonts',
    label: 'Fonts',
    checkoutPath: 'private-fonts',
    expectedSha: FONTS_SHA,
    commands: Object.freeze([
      Object.freeze(['ci', '--no-audit', '--no-fund']),
      Object.freeze(['run', 'check:node']),
      Object.freeze(['run', 'check']),
      Object.freeze(['test']),
      Object.freeze(['run', 'verify'])
    ])
  })
]);

function readGitHead(directory) {
  const result = spawnSync('git', ['-C', directory, 'rev-parse', 'HEAD'], {
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 15_000,
    stdio: ['ignore', 'pipe', 'ignore']
  });
  if (result.error || result.status !== 0) return '';
  return String(result.stdout ?? '').trim();
}

function runNpm(directory, args) {
  const result = spawnSync('npm', args, {
    cwd: directory,
    shell: false,
    windowsHide: true,
    timeout: 15 * 60 * 1000,
    stdio: 'ignore'
  });
  return result.error || result.status !== 0 ? 1 : 0;
}

export function createPrivateNodeProjectsValidator({
  rootDirectory,
  nodeVersion = process.version,
  readHead = readGitHead,
  runNpm = (directory, args) => runNpm(directory, args)
} = {}) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if (typeof nodeVersion !== 'string') throw new TypeError('nodeVersion must be a string.');
  if (typeof readHead !== 'function' || typeof runNpm !== 'function') {
    throw new TypeError('readHead and runNpm callbacks are required.');
  }

  return function validatePrivateNodeProjects() {
    if (nodeVersion !== NODE_VERSION) throw new Error('node-runtime-mismatch');
    const passed = [];
    for (const project of PRIVATE_NODE_PROJECTS) {
      const directory = path.join(rootDirectory, project.checkoutPath);
      if (readHead(directory) !== project.expectedSha) {
        throw new Error(project.id + ':revision-mismatch');
      }
      const stages = ['dependency-install', 'node-runtime-check', 'syntax-check', 'node-test-suite'];
      if (project.id === 'fonts') stages.push('catalogue-verification');
      project.commands.forEach((args, index) => {
        if (runNpm(directory, [...args]) !== 0) {
          throw new Error(project.id + ':' + stages[index]);
        }
      });
      passed.push(project.id);
    }
    return passed;
  };
}

function main() {
  const rootDirectory = path.dirname(fileURLToPath(import.meta.url));
  const validate = createPrivateNodeProjectsValidator({ rootDirectory });
  try {
    for (const project of validate()) {
      const label = PRIVATE_NODE_PROJECTS.find(item => item.id === project)?.label ?? 'Private project';
      process.stdout.write('Private ' + label + ' validation passed.\n');
    }
  } catch {
    console.error('Private Common Libraries and Fonts validation failed. Private diagnostics withheld.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
