#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

export const EXPECTED_FONTS_SHA = 'c2b0695a074d8d7f16edd47bc576aa4b15fafa55';
export const APPROVED_NODE_VERSION = 'v26.14.0';

const REQUIRED_GOOGLE_FAMILIES = 1900;
const SOURCE_SUBMODULE_PINS = Object.freeze([
  Object.freeze({ path: 'vendor/google-fonts', revision: '06bfe0d62a98375cb09c942fa18e68bd32cff057' }),
  Object.freeze({ path: 'vendor/microsoft-cascadia-code', revision: '56bcca3f2c1e4cb19458954f0e2bb4635960df91' }),
  Object.freeze({ path: 'vendor/microsoft-skeena', revision: '7d6ea003cd729cc1c54441d2c0406b587dee32da' })
]);
const SOURCE_SUBMODULES = Object.freeze(SOURCE_SUBMODULE_PINS.map(({ path: sourcePath }) => sourcePath));
const PRIVATE_ROOT = path.resolve('private-fonts');
const GENERATED_ROOT = path.join(PRIVATE_ROOT, 'generated', 'google-fonts-0.1.0');

function fail(stage, safeSummary = '') {
  const error = new Error('font-validation-failed');
  error.stage = stage;
  if (safeSummary) error.safeSummary = safeSummary;
  throw error;
}

const SAFE_TEST_ERROR_TYPES = Object.freeze([
  'AssertionError', 'TypeError', 'ReferenceError', 'RangeError', 'SyntaxError', 'Error'
]);

export function summarizeSafePrivateTestFailure(output) {
  const text = String(output ?? '').slice(0, 2 * 1024 * 1024);
  const count = label => {
    const match = new RegExp('^# ' + label + ' ([0-9]+)$', 'm').exec(text);
    return match ? match[1] : 'unknown';
  };
  const ordinals = [...new Set([...text.matchAll(/^not ok ([0-9]+)\b/gm)].map(match => match[1]))]
    .slice(0, 20);
  const assertionLines = new Set();
  for (const line of text.split(/\r?\n/)) {
    if (!/^\s+at\s/.test(line) && !/\blocation:/.test(line)) continue;
    const match = /:(\d+):\d+\)?$/.exec(line.trim());
    if (match) assertionLines.add(match[1]);
    if (assertionLines.size >= 20) break;
  }
  const errorTypes = SAFE_TEST_ERROR_TYPES.filter(type =>
    text.split(/\r?\n/).some(line =>
      line.includes("name: '" + type + "'") ||
      line.includes(type + ':') ||
      line.includes(type + ' [')
    )
  );
  return [
    'tests=' + count('tests'),
    'passed=' + count('pass'),
    'failed=' + count('fail'),
    'skipped=' + count('skipped'),
    'failure_ordinals=' + (ordinals.join(',') || 'none'),
    'assertion_lines=' + ([...assertionLines].join(',') || 'none'),
    'error_types=' + (errorTypes.join(',') || 'none')
  ].join('; ');
}

function execute(directory, executable, args, timeoutMs = 15 * 60 * 1000) {
  const result = spawnSync(executable, args, {
    cwd: directory,
    shell: false,
    windowsHide: true,
    encoding: 'utf8',
    timeout: timeoutMs,
    maxBuffer: 8 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (result.error || result.status !== 0) {
    const error = new Error('command-failed');
    error.stdout = String(result.stdout ?? '');
    error.stderr = String(result.stderr ?? '');
    error.exitCode = result.status;
    error.signal = result.signal;
    error.spawnErrorCode = result.error?.code;
    throw error;
  }
  return String(result.stdout ?? '');
}

function runStage(stage, directory, executable, args, timeoutMs) {
  try {
    return execute(directory, executable, args, timeoutMs);
  } catch {
    fail(stage);
  }
}

function readPackageManifest() {
  const manifestPath = path.join(GENERATED_ROOT, 'font-package.json');
  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch {
    fail('package-manifest-read');
  }
  return manifest;
}

function safeCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

const RELEASE_FAILURE_STAGES = new Set([
  'google-fonts',
  'microsoft-cascadia-code',
  'microsoft-skeena-indigenous',
  'family-combination',
  'staged-package-manifest-generation',
  'staged-catalogue-verification',
  'staged-package-manifest-verification'
]);
const RELEASE_FAILURE_CATEGORIES = new Set([
  'catalogue-face-detail-reserved-name-mismatch',
  'catalogue-reserved-name-flag-mismatch',
  'microsoft-cascadia-reserved-name-mismatch',
  'microsoft-skeena-reserved-name-mismatch',
  'reserved-name-validation',
  'catalogue-reserved-name-flag-invalid',
  'catalogue-face-details-reserved-names-invalid',
  'catalogue-face-details-reserved-names-duplicate',
  'catalogue-ofl-reserved-name-condition-missing',
  'catalogue-ofl-required-text-missing',
  'catalogue-ofl-reserved-name-condition-missing',
  'catalogue-ofl-required-text-missing',
  'source-import-validation'
]);
const SAFE_PROCESS_SIGNALS = new Set([
  'SIGABRT', 'SIGALRM', 'SIGBUS', 'SIGFPE', 'SIGHUP', 'SIGILL',
  'SIGINT', 'SIGKILL', 'SIGPIPE', 'SIGQUIT', 'SIGSEGV', 'SIGTERM',
  'SIGUSR1', 'SIGUSR2'
]);
const SAFE_SPAWN_ERROR_CODES = new Set([
  'EACCES', 'EAGAIN', 'EMFILE', 'ENFILE', 'ENOENT', 'ENOMEM',
  'EPERM', 'EPIPE', 'ETIMEDOUT'
]);

export function classifySafeReleaseFailure(diagnostic) {
  const details = diagnostic && typeof diagnostic === 'object'
    ? diagnostic
    : { stderr: String(diagnostic ?? '') };
  const text = String(details.stderr ?? '') + String.fromCharCode(10) + String(details.stdout ?? '');
  const prefix = 'Brightdesk 0.1.0 font import: ';
  const marker = ' stage failed (';
  const prefixIndex = text.indexOf(prefix);

  if (prefixIndex >= 0) {
    const line = text.slice(prefixIndex + prefix.length).split(String.fromCharCode(10), 1)[0];
    if (line.startsWith('pinned Google Fonts source is missing')) {
      return 'google-source-missing';
    }
    if (line.startsWith('output must be a child of the repository root')) {
      return 'release-output-path-invalid';
    }
    const markerIndex = line.indexOf(marker);
    const closeIndex = line.lastIndexOf(')');
    if (markerIndex > 0 && closeIndex > markerIndex + marker.length) {
      const stage = line.slice(0, markerIndex).toLowerCase();
      const category = line.slice(markerIndex + marker.length, closeIndex).toLowerCase();
      if (RELEASE_FAILURE_STAGES.has(stage)) {
        const safeOflSourceCategory =
          /^catalogue-ofl-reserved-name-condition-missing-(?:google-[a-z0-9-]{1,48}|(?:cascadia|skeena|other)-source-unidentified)$/.test(category);
        const safeOflRequiredTermCategory =
          /^catalogue-ofl-required-text-missing-(?:title|version|preamble|definitions|permission-and-conditions|termination|disclaimer|grant-of-permission|warranty-disclaimer|separate-sale-restriction|bundling-and-notice-condition|contributor-promotion-restriction|same-license-redistribution-condition|unclassified)-(?:google-[a-z0-9-]{1,48}|source-unidentified)$/.test(category);
        if (RELEASE_FAILURE_CATEGORIES.has(category) || safeOflSourceCategory || safeOflRequiredTermCategory) {
          return 'release-' + stage + '-' + category;
        }
        return 'release-' + stage + '-unclassified';
      }
    }
    if (line.startsWith('only ')) {
      const countMatch = line.match(/^only ([0-9][0-9,]*) Google Fonts families passed; at least ([0-9][0-9,]*) are required/);
      if (countMatch) {
        const actual = Number(countMatch[1].replaceAll(',', ''));
        const minimum = Number(countMatch[2].replaceAll(',', ''));
        if (Number.isSafeInteger(actual) && Number.isSafeInteger(minimum) && actual < minimum) {
          return 'google-family-count-' + actual + '-below-' + minimum;
        }
      }
    }
  }

  if (/Google Fonts import: cannot read Google Fonts submodule revision:/i.test(text)) {
    return 'google-source-revision-unreadable';
  }
  if (/Google Fonts import: Google Fonts source revision [a-f0-9]+ does not match pinned revision [a-f0-9]+/i.test(text)) {
    return 'google-source-revision-mismatch';
  }
  if (/Google Fonts import:/i.test(text)) {
    return 'google-source-validation-unclassified';
  }
  if (/Font catalogue:/i.test(text)) {
    return 'release-catalogue-validation-unclassified';
  }
  if (/Brightdesk font package manifest:/i.test(text)) {
    return 'release-package-manifest-validation-unclassified';
  }
  if (/Cannot find module|ERR_MODULE_NOT_FOUND|MODULE_NOT_FOUND/i.test(text)) {
    return 'release-process-module-not-found';
  }
  if (/FATAL ERROR:|JavaScript heap out of memory|Reached heap limit/i.test(text)) {
    return 'release-process-memory-exhausted';
  }
  const filesystemCodes = [
    'ENOENT', 'ENOTDIR', 'EACCES', 'EIO', 'EMFILE',
    'ENFILE', 'ENOMEM', 'ENOBUFS', 'ETIMEDOUT', 'EPIPE',
    'EEXIST', 'ENOTEMPTY', 'EBUSY', 'EROFS', 'EPERM',
    'ECONNRESET', 'ECONNREFUSED', 'EHOSTUNREACH', 'ENETUNREACH', 'EAI_AGAIN'
  ];
  const filesystemCode = filesystemCodes.find(code => text.includes(code));
  if (filesystemCode) {
    return 'release-filesystem-' + filesystemCode.toLowerCase();
  }

  const runtimeErrorKinds = [
    ['TypeError', 'type-error'],
    ['ReferenceError', 'reference-error'],
    ['RangeError', 'range-error'],
    ['SyntaxError', 'syntax-error'],
    ['AssertionError', 'assertion-error'],
    ['Error', 'runtime-error']
  ];
  for (const [name, category] of runtimeErrorKinds) {
    if (text.includes(name + ':') || text.includes(name + ' [')) {
      return 'release-process-' + category;
    }
  }

  const spawnErrorCode = String(details.spawnErrorCode ?? '').toUpperCase();
  if (SAFE_SPAWN_ERROR_CODES.has(spawnErrorCode)) {
    return 'release-process-spawn-' + spawnErrorCode.toLowerCase();
  }
  const signal = String(details.signal ?? '').toUpperCase();
  if (SAFE_PROCESS_SIGNALS.has(signal)) {
    return 'release-process-signal-' + signal.toLowerCase();
  }
  if (!text.trim() && details.exitCode === 1) return 'release-process-empty-output';
  const exitCode = details.exitCode;
  if (Number.isInteger(exitCode) && exitCode >= 0 && exitCode <= 255) {
    return 'release-process-exit-' + exitCode;
  }
  return diagnostic && typeof diagnostic === 'object' ? 'release-process-unclassified-output' : 'release-import-unknown';
}

export function validateFontReleaseCandidate({
  privateRoot = PRIVATE_ROOT,
  expectedSha = EXPECTED_FONTS_SHA,
  nodeVersion = process.version,
  executeCommand = execute
} = {}) {
  if (nodeVersion !== APPROVED_NODE_VERSION) fail('node-runtime');
  if (!fs.existsSync(privateRoot)) fail('private-checkout-missing');

  const actualSha = runStage(
    'revision-check',
    privateRoot,
    'git',
    ['rev-parse', 'HEAD']
  ).trim();
  if (!/^[a-f0-9]{40}$/.test(actualSha) || actualSha !== expectedSha) fail('revision-mismatch');

  const invoke = (stage, executable, args, timeoutMs) => {
    try {
      return executeCommand(privateRoot, executable, args, timeoutMs);
    } catch (error) {
      if (stage === 'release-package-build') {
        const safeFailure = classifySafeReleaseFailure(error);
        fail(safeFailure);
      }
      if (stage === 'full-test-suite' || stage === 'release-test-suite') {
        const output = String(error.stdout ?? '') + String.fromCharCode(10) + String(error.stderr ?? '');
        fail(stage, summarizeSafePrivateTestFailure(output));
      }
      fail(stage);
    }
  };

  invoke('locked-dependency-install', 'npm', ['ci', '--no-audit', '--no-fund'], 20 * 60 * 1000);
  invoke('node-version-check', 'npm', ['run', 'check:node']);
  invoke('full-syntax-check', 'npm', ['run', 'check']);
  invoke('full-test-suite', 'npm', ['test'], 30 * 60 * 1000);
  invoke('release-syntax-check', 'npm', ['run', 'check:release']);
  invoke('release-test-suite', 'npm', ['run', 'test:release'], 30 * 60 * 1000);

  invoke(
    'pinned-source-checkout',
    'git',
    ['submodule', 'update', '--init', '--depth', '1', ...SOURCE_SUBMODULES],
    60 * 60 * 1000
  );
  for (const source of SOURCE_SUBMODULE_PINS) {
    const actualSourceSha = runStage(
      'source-submodule-checkout',
      PRIVATE_ROOT,
      'git',
      ['-C', source.path, 'rev-parse', 'HEAD']
    ).trim().toLowerCase();
    if (actualSourceSha !== source.revision) fail('source-submodule-revision-mismatch');
  }
  const importOutput = invoke(
    'release-package-build',
    'node',
    ['scripts/import-release-0.1.0.mjs'],
    120 * 60 * 1000
  );
  let importSummary;
  try {
    importSummary = JSON.parse(importOutput);
  } catch {
    fail('release-build-summary');
  }

  const googleFamilies = importSummary?.sources?.googleFonts?.familyCount;
  const cascadiaFamilies = importSummary?.sources?.microsoftCascadiaCode?.familyCount;
  const skeenaFamilies = importSummary?.sources?.microsoftSkeenaIndigenous?.familyCount;
  const totalFamilies = importSummary?.familyCount;
  const importedFiles = importSummary?.fileCount;

  if (!safeCount(googleFamilies) || googleFamilies < REQUIRED_GOOGLE_FAMILIES ||
      !safeCount(cascadiaFamilies) || cascadiaFamilies < 1 ||
      !safeCount(skeenaFamilies) || skeenaFamilies < 1 ||
      !safeCount(totalFamilies) || totalFamilies < REQUIRED_GOOGLE_FAMILIES ||
      !safeCount(importedFiles) || importedFiles < 1) {
    fail('release-source-counts');
  }

  invoke(
    'generated-package-verification',
    'npm',
    ['run', 'verify:release-generated'],
    30 * 60 * 1000
  );
  invoke('repository-catalogue-verification', 'npm', ['run', 'verify']);

  const packageManifest = readPackageManifest();
  const packageFileCount = packageManifest?.fileCount;
  const packageBytes = packageManifest?.totalBytes;
  const catalogue = packageManifest?.catalogue;

  if (packageManifest?.packageId !== 'brightdesk-font-library' ||
      packageManifest?.releaseProfile !== '0.1.0' ||
      !safeCount(packageFileCount) || packageFileCount < 1 ||
      !safeCount(packageBytes) || packageBytes < 1 ||
      catalogue?.familyCount !== totalFamilies ||
      catalogue?.fontFileCount !== importedFiles) {
    fail('package-manifest-integrity');
  }

  return Object.freeze({
    googleFamilies,
    cascadiaFamilies,
    skeenaFamilies,
    totalFamilies,
    fontFiles: importedFiles,
    packageFiles: packageFileCount,
    packageBytes
  });
}

function main() {
  try {
    const result = validateFontReleaseCandidate();
    console.log(
      'Fonts 0.1.0 package verified: ' +
      result.googleFamilies + ' Google families; ' +
      result.cascadiaFamilies + ' Cascadia families; ' +
      result.skeenaFamilies + ' Skeena families; ' +
      result.totalFamilies + ' total families; ' +
      result.fontFiles + ' font files; ' +
      result.packageFiles + ' package files; ' +
      result.packageBytes + ' package bytes.'
    );
  } catch (error) {
    const stage = /^[a-z0-9-]+$/.test(String(error?.stage ?? ''))
      ? error.stage
      : 'unknown-stage';
    const safeSummary = typeof error?.safeSummary === 'string' &&
      /^[A-Za-z0-9=; ,_-]+$/.test(error.safeSummary)
      ? ' ' + error.safeSummary
      : '';
    console.error('Fonts 0.1.0 validation failed at ' + stage + '.' + safeSummary + ' Private diagnostics withheld.');
    process.exitCode = 1;
  } finally {
    try {
      fs.rmSync(GENERATED_ROOT, { recursive: true, force: true });
    } catch {
      console.error('Fonts generated-package cleanup failed.');
      process.exitCode = 1;
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  main();
}
, 'm').exec(text);
    return match ? match[1] : 'unknown';
  };
  const ordinals = [...new Set([...text.matchAll(/^not ok ([0-9]+)\\b/gm)].map(match => match[1]))]
    .slice(0, 20);
  const assertionLines = new Set();
  for (const line of text.split('\\n')) {
    if (!/^\\s+at\\s/.test(line) && !/\\blocation:/.test(line)) continue;
    const match = /:(\\d+):\\d+\\)?$/.exec(line.trim());
    if (match) assertionLines.add(match[1]);
    if (assertionLines.size >= 20) break;
  }
  const errorTypes = SAFE_TEST_ERROR_TYPES.filter(type =>
    new RegExp('\\\\b' + type + '\\\\b').test(text)
  );
  return [
    'tests=' + count('tests'),
    'passed=' + count('pass'),
    'failed=' + count('fail'),
    'skipped=' + count('skipped'),
    'failure_ordinals=' + (ordinals.join(',') || 'none'),
    'assertion_lines=' + ([...assertionLines].join(',') || 'none'),
    'error_types=' + (errorTypes.join(',') || 'none')
  ].join('; ');
}

function execute(directory, executable, args, timeoutMs = 15 * 60 * 1000) {
  const result = spawnSync(executable, args, {
    cwd: directory,
    shell: false,
    windowsHide: true,
    encoding: 'utf8',
    timeout: timeoutMs,
    maxBuffer: 8 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe']
  });
  if (result.error || result.status !== 0) {
    const error = new Error('command-failed');
    error.stdout = String(result.stdout ?? '');
    error.stderr = String(result.stderr ?? '');
    error.exitCode = result.status;
    error.signal = result.signal;
    error.spawnErrorCode = result.error?.code;
    throw error;
  }
  return String(result.stdout ?? '');
}

function runStage(stage, directory, executable, args, timeoutMs) {
  try {
    return execute(directory, executable, args, timeoutMs);
  } catch {
    fail(stage);
  }
}

function readPackageManifest() {
  const manifestPath = path.join(GENERATED_ROOT, 'font-package.json');
  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch {
    fail('package-manifest-read');
  }
  return manifest;
}

function safeCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

const RELEASE_FAILURE_STAGES = new Set([
  'google-fonts',
  'microsoft-cascadia-code',
  'microsoft-skeena-indigenous',
  'family-combination',
  'staged-package-manifest-generation',
  'staged-catalogue-verification',
  'staged-package-manifest-verification'
]);
const RELEASE_FAILURE_CATEGORIES = new Set([
  'catalogue-face-detail-reserved-name-mismatch',
  'catalogue-reserved-name-flag-mismatch',
  'microsoft-cascadia-reserved-name-mismatch',
  'microsoft-skeena-reserved-name-mismatch',
  'reserved-name-validation',
  'catalogue-reserved-name-flag-invalid',
  'catalogue-face-details-reserved-names-invalid',
  'catalogue-face-details-reserved-names-duplicate',
  'catalogue-ofl-reserved-name-condition-missing',
  'catalogue-ofl-required-text-missing',
  'catalogue-ofl-reserved-name-condition-missing',
  'catalogue-ofl-required-text-missing',
  'source-import-validation'
]);
const SAFE_PROCESS_SIGNALS = new Set([
  'SIGABRT', 'SIGALRM', 'SIGBUS', 'SIGFPE', 'SIGHUP', 'SIGILL',
  'SIGINT', 'SIGKILL', 'SIGPIPE', 'SIGQUIT', 'SIGSEGV', 'SIGTERM',
  'SIGUSR1', 'SIGUSR2'
]);
const SAFE_SPAWN_ERROR_CODES = new Set([
  'EACCES', 'EAGAIN', 'EMFILE', 'ENFILE', 'ENOENT', 'ENOMEM',
  'EPERM', 'EPIPE', 'ETIMEDOUT'
]);

export function classifySafeReleaseFailure(diagnostic) {
  const details = diagnostic && typeof diagnostic === 'object'
    ? diagnostic
    : { stderr: String(diagnostic ?? '') };
  const text = String(details.stderr ?? '') + String.fromCharCode(10) + String(details.stdout ?? '');
  const prefix = 'Brightdesk 0.1.0 font import: ';
  const marker = ' stage failed (';
  const prefixIndex = text.indexOf(prefix);

  if (prefixIndex >= 0) {
    const line = text.slice(prefixIndex + prefix.length).split(String.fromCharCode(10), 1)[0];
    if (line.startsWith('pinned Google Fonts source is missing')) {
      return 'google-source-missing';
    }
    if (line.startsWith('output must be a child of the repository root')) {
      return 'release-output-path-invalid';
    }
    const markerIndex = line.indexOf(marker);
    const closeIndex = line.lastIndexOf(')');
    if (markerIndex > 0 && closeIndex > markerIndex + marker.length) {
      const stage = line.slice(0, markerIndex).toLowerCase();
      const category = line.slice(markerIndex + marker.length, closeIndex).toLowerCase();
      if (RELEASE_FAILURE_STAGES.has(stage)) {
        const safeOflSourceCategory =
          /^catalogue-ofl-reserved-name-condition-missing-(?:google-[a-z0-9-]{1,48}|(?:cascadia|skeena|other)-source-unidentified)$/.test(category);
        const safeOflRequiredTermCategory =
          /^catalogue-ofl-required-text-missing-(?:title|version|preamble|definitions|permission-and-conditions|termination|disclaimer|grant-of-permission|warranty-disclaimer|separate-sale-restriction|bundling-and-notice-condition|contributor-promotion-restriction|same-license-redistribution-condition|unclassified)-(?:google-[a-z0-9-]{1,48}|source-unidentified)$/.test(category);
        if (RELEASE_FAILURE_CATEGORIES.has(category) || safeOflSourceCategory || safeOflRequiredTermCategory) {
          return 'release-' + stage + '-' + category;
        }
        return 'release-' + stage + '-unclassified';
      }
    }
    if (line.startsWith('only ')) {
      const countMatch = line.match(/^only ([0-9][0-9,]*) Google Fonts families passed; at least ([0-9][0-9,]*) are required/);
      if (countMatch) {
        const actual = Number(countMatch[1].replaceAll(',', ''));
        const minimum = Number(countMatch[2].replaceAll(',', ''));
        if (Number.isSafeInteger(actual) && Number.isSafeInteger(minimum) && actual < minimum) {
          return 'google-family-count-' + actual + '-below-' + minimum;
        }
      }
    }
  }

  if (/Google Fonts import: cannot read Google Fonts submodule revision:/i.test(text)) {
    return 'google-source-revision-unreadable';
  }
  if (/Google Fonts import: Google Fonts source revision [a-f0-9]+ does not match pinned revision [a-f0-9]+/i.test(text)) {
    return 'google-source-revision-mismatch';
  }
  if (/Google Fonts import:/i.test(text)) {
    return 'google-source-validation-unclassified';
  }
  if (/Font catalogue:/i.test(text)) {
    return 'release-catalogue-validation-unclassified';
  }
  if (/Brightdesk font package manifest:/i.test(text)) {
    return 'release-package-manifest-validation-unclassified';
  }
  if (/Cannot find module|ERR_MODULE_NOT_FOUND|MODULE_NOT_FOUND/i.test(text)) {
    return 'release-process-module-not-found';
  }
  if (/FATAL ERROR:|JavaScript heap out of memory|Reached heap limit/i.test(text)) {
    return 'release-process-memory-exhausted';
  }
  const filesystemCodes = [
    'ENOENT', 'ENOTDIR', 'EACCES', 'EIO', 'EMFILE',
    'ENFILE', 'ENOMEM', 'ENOBUFS', 'ETIMEDOUT', 'EPIPE',
    'EEXIST', 'ENOTEMPTY', 'EBUSY', 'EROFS', 'EPERM',
    'ECONNRESET', 'ECONNREFUSED', 'EHOSTUNREACH', 'ENETUNREACH', 'EAI_AGAIN'
  ];
  const filesystemCode = filesystemCodes.find(code => text.includes(code));
  if (filesystemCode) {
    return 'release-filesystem-' + filesystemCode.toLowerCase();
  }

  const runtimeErrorKinds = [
    ['TypeError', 'type-error'],
    ['ReferenceError', 'reference-error'],
    ['RangeError', 'range-error'],
    ['SyntaxError', 'syntax-error'],
    ['AssertionError', 'assertion-error'],
    ['Error', 'runtime-error']
  ];
  for (const [name, category] of runtimeErrorKinds) {
    if (text.includes(name + ':') || text.includes(name + ' [')) {
      return 'release-process-' + category;
    }
  }

  const spawnErrorCode = String(details.spawnErrorCode ?? '').toUpperCase();
  if (SAFE_SPAWN_ERROR_CODES.has(spawnErrorCode)) {
    return 'release-process-spawn-' + spawnErrorCode.toLowerCase();
  }
  const signal = String(details.signal ?? '').toUpperCase();
  if (SAFE_PROCESS_SIGNALS.has(signal)) {
    return 'release-process-signal-' + signal.toLowerCase();
  }
  if (!text.trim() && details.exitCode === 1) return 'release-process-empty-output';
  const exitCode = details.exitCode;
  if (Number.isInteger(exitCode) && exitCode >= 0 && exitCode <= 255) {
    return 'release-process-exit-' + exitCode;
  }
  return diagnostic && typeof diagnostic === 'object' ? 'release-process-unclassified-output' : 'release-import-unknown';
}

export function validateFontReleaseCandidate({
  privateRoot = PRIVATE_ROOT,
  expectedSha = EXPECTED_FONTS_SHA,
  nodeVersion = process.version,
  executeCommand = execute
} = {}) {
  if (nodeVersion !== APPROVED_NODE_VERSION) fail('node-runtime');
  if (!fs.existsSync(privateRoot)) fail('private-checkout-missing');

  const actualSha = runStage(
    'revision-check',
    privateRoot,
    'git',
    ['rev-parse', 'HEAD']
  ).trim();
  if (!/^[a-f0-9]{40}$/.test(actualSha) || actualSha !== expectedSha) fail('revision-mismatch');

  const invoke = (stage, executable, args, timeoutMs) => {
    try {
      return executeCommand(privateRoot, executable, args, timeoutMs);
    } catch (error) {
      if (stage === 'release-package-build') {
        const safeFailure = classifySafeReleaseFailure(error);
        fail(safeFailure);
      }
      if (stage === 'full-test-suite' || stage === 'release-test-suite') {
        const output = String(error.stdout ?? '') + String.fromCharCode(10) + String(error.stderr ?? '');
        fail(stage, summarizeSafePrivateTestFailure(output));
      }
      fail(stage);
    }
  };

  invoke('locked-dependency-install', 'npm', ['ci', '--no-audit', '--no-fund'], 20 * 60 * 1000);
  invoke('node-version-check', 'npm', ['run', 'check:node']);
  invoke('full-syntax-check', 'npm', ['run', 'check']);
  invoke('full-test-suite', 'npm', ['test'], 30 * 60 * 1000);
  invoke('release-syntax-check', 'npm', ['run', 'check:release']);
  invoke('release-test-suite', 'npm', ['run', 'test:release'], 30 * 60 * 1000);

  invoke(
    'pinned-source-checkout',
    'git',
    ['submodule', 'update', '--init', '--depth', '1', ...SOURCE_SUBMODULES],
    60 * 60 * 1000
  );
  for (const source of SOURCE_SUBMODULE_PINS) {
    const actualSourceSha = runStage(
      'source-submodule-checkout',
      PRIVATE_ROOT,
      'git',
      ['-C', source.path, 'rev-parse', 'HEAD']
    ).trim().toLowerCase();
    if (actualSourceSha !== source.revision) fail('source-submodule-revision-mismatch');
  }
  const importOutput = invoke(
    'release-package-build',
    'node',
    ['scripts/import-release-0.1.0.mjs'],
    120 * 60 * 1000
  );
  let importSummary;
  try {
    importSummary = JSON.parse(importOutput);
  } catch {
    fail('release-build-summary');
  }

  const googleFamilies = importSummary?.sources?.googleFonts?.familyCount;
  const cascadiaFamilies = importSummary?.sources?.microsoftCascadiaCode?.familyCount;
  const skeenaFamilies = importSummary?.sources?.microsoftSkeenaIndigenous?.familyCount;
  const totalFamilies = importSummary?.familyCount;
  const importedFiles = importSummary?.fileCount;

  if (!safeCount(googleFamilies) || googleFamilies < REQUIRED_GOOGLE_FAMILIES ||
      !safeCount(cascadiaFamilies) || cascadiaFamilies < 1 ||
      !safeCount(skeenaFamilies) || skeenaFamilies < 1 ||
      !safeCount(totalFamilies) || totalFamilies < REQUIRED_GOOGLE_FAMILIES ||
      !safeCount(importedFiles) || importedFiles < 1) {
    fail('release-source-counts');
  }

  invoke(
    'generated-package-verification',
    'npm',
    ['run', 'verify:release-generated'],
    30 * 60 * 1000
  );
  invoke('repository-catalogue-verification', 'npm', ['run', 'verify']);

  const packageManifest = readPackageManifest();
  const packageFileCount = packageManifest?.fileCount;
  const packageBytes = packageManifest?.totalBytes;
  const catalogue = packageManifest?.catalogue;

  if (packageManifest?.packageId !== 'brightdesk-font-library' ||
      packageManifest?.releaseProfile !== '0.1.0' ||
      !safeCount(packageFileCount) || packageFileCount < 1 ||
      !safeCount(packageBytes) || packageBytes < 1 ||
      catalogue?.familyCount !== totalFamilies ||
      catalogue?.fontFileCount !== importedFiles) {
    fail('package-manifest-integrity');
  }

  return Object.freeze({
    googleFamilies,
    cascadiaFamilies,
    skeenaFamilies,
    totalFamilies,
    fontFiles: importedFiles,
    packageFiles: packageFileCount,
    packageBytes
  });
}

function main() {
  try {
    const result = validateFontReleaseCandidate();
    console.log(
      'Fonts 0.1.0 package verified: ' +
      result.googleFamilies + ' Google families; ' +
      result.cascadiaFamilies + ' Cascadia families; ' +
      result.skeenaFamilies + ' Skeena families; ' +
      result.totalFamilies + ' total families; ' +
      result.fontFiles + ' font files; ' +
      result.packageFiles + ' package files; ' +
      result.packageBytes + ' package bytes.'
    );
  } catch (error) {
    const stage = /^[a-z0-9-]+$/.test(String(error?.stage ?? ''))
      ? error.stage
      : 'unknown-stage';
    const safeSummary = typeof error?.safeSummary === 'string' &&
      /^[a-z0-9=; ,_-]+$/.test(error.safeSummary)
      ? ' ' + error.safeSummary
      : '';
    console.error('Fonts 0.1.0 validation failed at ' + stage + '.' + safeSummary + ' Private diagnostics withheld.');
    process.exitCode = 1;
  } finally {
    try {
      fs.rmSync(GENERATED_ROOT, { recursive: true, force: true });
    } catch {
      console.error('Fonts generated-package cleanup failed.');
      process.exitCode = 1;
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  main();
}
