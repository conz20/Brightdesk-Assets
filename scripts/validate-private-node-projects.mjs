import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const NODE_VERSION = 'v26.14.0';

export const PRIVATE_NODE_PROJECTS = Object.freeze([
  Object.freeze({
    id: 'common-libs',
    label: 'Common Libraries',
    checkoutPath: 'private-common-libs',
    expectedSha: '017bb2374ab211be4db324005f796bbe0d8e4310',
    commands: Object.freeze([
      Object.freeze({ stage: 'dependency-install', executable: 'npm', args: ['ci', '--no-audit', '--no-fund'] }),
      Object.freeze({ stage: 'node-runtime-check', executable: 'npm', args: ['run', 'check:node'] }),
      Object.freeze({ stage: 'syntax-check', executable: 'npm', args: ['run', 'check'] }),
      Object.freeze({ stage: 'node-test-suite', executable: 'npm', args: ['test'] })
    ])
  }),
  Object.freeze({
    id: 'common-actions',
    label: 'Common Actions',
    checkoutPath: 'private-common-actions',
    expectedSha: '2277b3b20cc6aafc46b6a6678c2a39c5bc81c0f9',
    commands: Object.freeze([
      Object.freeze({ stage: 'dependency-install', executable: 'npm', args: ['ci', '--no-audit', '--no-fund'] }),
      Object.freeze({ stage: 'node-runtime-check', executable: 'npm', args: ['run', 'check:node'] }),
      Object.freeze({ stage: 'syntax-check', executable: 'npm', args: ['run', 'check'] }),
      Object.freeze({ stage: 'node-test-suite', executable: 'npm', args: ['test'] }),
      Object.freeze({ stage: 'action-contract-verification', executable: 'npm', args: ['run', 'verify'] }),
      Object.freeze({ stage: 'readme-visual-validation', executable: 'npm', args: ['run', 'validate:readme-visuals'] })
    ])
  }),
  Object.freeze({
    id: 'fonts',
    label: 'Fonts',
    checkoutPath: 'private-fonts',
    expectedSha: '4c6bcde0020aeae135b8e739a8d76d720dd5db39',
    commands: Object.freeze([
      Object.freeze({ stage: 'dependency-install', executable: 'npm', args: ['ci', '--no-audit', '--no-fund'] }),
      Object.freeze({ stage: 'node-runtime-check', executable: 'npm', args: ['run', 'check:node'] }),
      Object.freeze({ stage: 'syntax-check', executable: 'npm', args: ['run', 'check'] }),
      Object.freeze({ stage: 'node-test-suite', executable: 'npm', args: ['test'] }),
      Object.freeze({ stage: 'catalogue-verification', executable: 'npm', args: ['run', 'verify'] })
    ])
  }),
  Object.freeze({
    id: 'release-tools',
    label: 'Release Tools',
    checkoutPath: 'private-release-tools',
    expectedSha: '39e64f9f9c104b7a788240adb01f7d315f137c12',
    commands: Object.freeze([
      Object.freeze({ stage: 'syntax-audit-core', executable: 'node', args: ['--check', 'scripts/release-audit-core.mjs'] }),
      Object.freeze({ stage: 'syntax-audit-cli', executable: 'node', args: ['--check', 'scripts/release-audit.mjs'] }),
      Object.freeze({ stage: 'manifest-schema-check', executable: 'node', args: ['-e', 'JSON.parse(require("node:fs").readFileSync("schemas/release-manifest.schema.json", "utf8"))'] }),
      Object.freeze({ stage: 'node-test-suite', executable: 'npm', args: ['test'] })
    ])
  }),
  Object.freeze({
    id: 'localization',
    label: 'Localization',
    checkoutPath: 'private-localization',
    expectedSha: '5736d8885f06af50c2a30e50748a8c96b200ba42',
    commands: Object.freeze([
      Object.freeze({ stage: 'catalogue-validation', executable: 'npm', args: ['run', 'check:catalogue'] }),
      Object.freeze({ stage: 'node-test-suite', executable: 'npm', args: ['test'] })
    ])
  }),
  Object.freeze({
    id: 'notes',
    label: 'Notes',
    checkoutPath: 'private-notes',
    expectedSha: '8d7561b18f8520fc3d51eeb6b6298a70cd293193',
    commands: Object.freeze([
      Object.freeze({ stage: 'lockfile-verification', executable: 'npm', args: ['run', 'lock:verify'] }),
      Object.freeze({ stage: 'dependency-install', executable: 'npm', args: ['ci', '--no-audit', '--no-fund'] }),
      Object.freeze({ stage: 'licence-verification', executable: 'npm', args: ['run', 'verify:licenses'] }),
      Object.freeze({ stage: 'node-test-file-01', executable: 'node', args: ['--test', 'tests/app-catalog.test.js'] }),
      Object.freeze({ stage: 'node-test-seeds-catalog', executable: 'node', args: ['--test', '--test-name-pattern=product repository catalogue', 'tests/app-repository-seeds.test.js'] }),
      Object.freeze({ stage: 'node-test-seeds-copy', executable: 'node', args: ['--test', '--test-name-pattern=generated customer copy', 'tests/app-repository-seeds.test.js'] }),
      Object.freeze({ stage: 'node-test-seeds-generation', executable: 'node', args: ['--test', '--test-name-pattern=product repository generation', 'tests/app-repository-seeds.test.js'] }),
      Object.freeze({ stage: 'node-test-file-03', executable: 'node', args: ['--test', 'tests/common-libs-storage.test.js'] }),
      Object.freeze({ stage: 'node-test-file-04', executable: 'node', args: ['--test', 'tests/current-stable-toolchain.test.js'] }),
      Object.freeze({ stage: 'node-test-file-05', executable: 'node', args: ['--test', 'tests/database-service.test.js'] }),
      Object.freeze({ stage: 'node-test-file-06', executable: 'node', args: ['--test', 'tests/database-ui-integration.test.js'] }),
      Object.freeze({ stage: 'node-test-file-07', executable: 'node', args: ['--test', 'tests/dictionary-service-live.test.js'] }),
      Object.freeze({ stage: 'node-test-file-08', executable: 'node', args: ['--test', 'tests/dictionary-service.test.js'] }),
      Object.freeze({ stage: 'node-test-bucket-2', executable: 'node', args: ['--test', 'tests/file-service.test.js', 'tests/forms-service.test.js', 'tests/forms-ui-integration.test.js', 'tests/formula.test.js', 'tests/installer-agreement.test.js', 'tests/integrated-app-shell.test.js', 'tests/language-service.test.js', 'tests/license-verification.test.js'] }),
      Object.freeze({ stage: 'node-test-bucket-3', executable: 'node', args: ['--test', 'tests/lists-service.test.js', 'tests/lists-ui-integration.test.js', 'tests/main-product-catalog.test.js', 'tests/motion-integration.test.js', 'tests/node-runtime-setup.test.js', 'tests/nsis-uninstaller-patch.test.js', 'tests/page-layout.test.js', 'tests/planner-service.test.js'] }),
      Object.freeze({ stage: 'node-test-bucket-4', executable: 'node', args: ['--test', 'tests/planner-ui-integration.test.js', 'tests/rea-bench.test.js', 'tests/release-collector.test.js', 'tests/release-readiness.test.js', 'tests/release-workflows.test.js', 'tests/resource-protection.test.js', 'tests/standalone-downloads.test.js', 'tests/standalone-pages.test.js'] }),
      Object.freeze({ stage: 'node-test-bucket-5', executable: 'node', args: ['--test', 'tests/todo-service.test.js', 'tests/todo-ui-integration.test.js', 'tests/update-only-network-policy.test.js', 'tests/visual-branding.test.js', 'tests/workspace-service.test.js', 'tests/workspace-ui-integration.test.js'] }),
      Object.freeze({ stage: 'release-preflight', executable: 'npm', args: ['run', 'release:preflight'] }),
      Object.freeze({ stage: 'high-severity-dependency-audit', executable: 'npm', args: ['audit', '--audit-level=high'] })
    ])
  }),
  Object.freeze({
    id: 'type-preview',
    label: 'Type Preview',
    checkoutPath: 'private-type-preview',
    expectedSha: 'e008e865ef33099105290ba72d9cecb16fe8727e',
    commands: Object.freeze([
      Object.freeze({ stage: 'dependency-install', executable: 'npm', args: ['ci', '--no-audit', '--no-fund'] }),
      Object.freeze({ stage: 'node-quality-suite', executable: 'npm', args: ['run', 'verify'] })
    ])
  }),
  Object.freeze({
    id: 'voice',
    label: 'Voice',
    checkoutPath: 'private-voice',
    expectedSha: '652e66018a8d2d678007696508221cf66947383c',
    commands: Object.freeze([
      Object.freeze({ stage: 'language-catalogue-validation', executable: 'npm', args: ['run', 'validate:languages'] }),
      Object.freeze({ stage: 'model-pack-validation', executable: 'npm', args: ['run', 'validate:model-packs'] }),
      Object.freeze({ stage: 'node-test-suite', executable: 'npm', args: ['test'] }),
      Object.freeze({ stage: 'workflow-policy-validation', executable: 'bash', args: ['scripts/check-workflow-policy.sh'] })
    ])
  }),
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

function executeCommand(directory, executable, args) {
  const result = spawnSync(executable, args, {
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
  runCommand = executeCommand,
  projects = PRIVATE_NODE_PROJECTS
} = {}) {
  if (typeof rootDirectory !== 'string' || !rootDirectory.trim()) {
    throw new TypeError('A validation root directory is required.');
  }
  if (typeof nodeVersion !== 'string') throw new TypeError('nodeVersion must be a string.');
  if (typeof readHead !== 'function' || typeof runCommand !== 'function') {
    throw new TypeError('readHead and runCommand callbacks are required.');
  }
  if (!Array.isArray(projects)) throw new TypeError('projects must be an array.');

  return function validatePrivateNodeProjects() {
    if (nodeVersion !== NODE_VERSION) throw new Error('node-runtime-mismatch');
    const passed = [];
    for (const project of projects) {
      const directory = path.join(rootDirectory, project.checkoutPath);
      if (readHead(directory) !== project.expectedSha) {
        throw new Error(project.id + ':revision-mismatch');
      }
      for (const command of project.commands) {
        if (runCommand(directory, command.executable, [...command.args]) !== 0) {
          throw new Error(project.id + ':' + command.stage);
        }
      }
      passed.push(project.id);
    }
    return passed;
  };
}

export function formatSafePrivateFailure(error) {
  const value = String(error?.message ?? '');
  return /^[a-z0-9-]+:[a-z0-9-]+$/.test(value) ? value : 'unknown-stage';
}

function main() {
  const rootDirectory = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const validate = createPrivateNodeProjectsValidator({ rootDirectory });
  try {
    for (const id of validate()) {
      const label = PRIVATE_NODE_PROJECTS.find(item => item.id === id)?.label ?? 'Private project';
      process.stdout.write('Private ' + label + ' validation passed.\n');
    }
  } catch (error) {
    const safeStage = formatSafePrivateFailure(error);
    console.error('Private Node project validation failed at ' + safeStage + '. Private diagnostics withheld.');
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
