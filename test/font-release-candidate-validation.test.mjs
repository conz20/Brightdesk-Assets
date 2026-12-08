import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const workflow = readFileSync(
  new URL('../.github/workflows/font-release-candidate-validation.yml', import.meta.url),
  'utf8'
);
const validator = readFileSync(
  new URL('../scripts/validate-font-release-candidate.mjs', import.meta.url),
  'utf8'
);

const expectedSha = '20081254522f742c658e89adb7d6aa137b33b19c';
const branch = 'automation/fonts-pr6-release-validation-2026-12-08';

test('Fonts release validation is owner-only and runs only on its dedicated push branch', () => {
  assert.ok(workflow.includes('      - ' + branch));
  assert.ok(workflow.includes("if: github.actor == 'conz20'"));
  assert.ok(workflow.includes("github.ref == 'refs/heads/" + branch + "'"));
  assert.ok(workflow.includes('contents: read'));
  assert.equal(workflow.includes('pull_request:'), false);
  assert.equal(workflow.includes('workflow_dispatch:'), false);
  assert.equal(workflow.includes('schedule:'), false);
});

test('validation uses a standard GitHub-hosted Ubuntu runner with bounded time', () => {
  assert.ok(workflow.includes('runs-on: ubuntu-latest'));
  assert.ok(workflow.includes('timeout-minutes: 180'));
  assert.ok(workflow.includes('cancel-in-progress: true'));
  assert.doesNotMatch(workflow, /self-hosted|larger-runner|2xl|4xl/i);
});

test('the public harness suite runs before private access is created', () => {
  const publicTests = workflow.indexOf('- name: Test the public validation harness before private access');
  const privateToken = workflow.indexOf('- name: Create short-lived read-only Fonts token');
  assert.ok(publicTests >= 0);
  assert.ok(privateToken > publicTests);
  assert.ok(workflow.includes('run: npm test'));
});

test('private access is restricted to Fonts Contents read only', () => {
  const start = workflow.indexOf('- name: Create short-lived read-only Fonts token');
  const end = workflow.indexOf('- name: Check out exact Brightdesk Fonts PR #6', start);
  assert.ok(start >= 0 && end > start);
  const tokenStep = workflow.slice(start, end);
  assert.ok(tokenStep.includes('repositories: |'));
  assert.ok(tokenStep.includes('Brightdesk-Fonts'));
  assert.ok(tokenStep.includes('permission-contents: read'));
  assert.doesNotMatch(tokenStep, /permission-[a-z-]+: write|permission-(issues|pull-requests|actions):/);
  assert.ok(tokenStep.includes('actions/create-github-app-token@f418cff399f7aef4c2f0ad47e25ca7a6abbdd6fc'));
});

test('private checkout is pinned to the reviewed Fonts PR head without persisted credentials', () => {
  assert.ok(workflow.includes('ref: ' + expectedSha));
  assert.ok(workflow.includes('repository: conz20/Brightdesk-Fonts'));
  assert.ok(workflow.includes('token: ${{ steps.private-read.outputs.token }}'));
  assert.ok(workflow.includes('persist-credentials: false'));
  assert.ok(validator.includes(expectedSha));
});

test('validator checks the exact revision, approved Node version and only pinned release submodules', () => {
  assert.ok(validator.includes("['rev-parse', 'HEAD']"));
  assert.ok(validator.includes("'v26.14.0'"));
  for (const source of ['vendor/google-fonts', 'vendor/microsoft-cascadia-code', 'vendor/microsoft-skeena']) {
    assert.ok(validator.includes(source), 'missing pinned 0.1.0 source: ' + source);
  }
  assert.ok(validator.includes("['submodule', 'update', '--init', '--depth', '1'"));
  assert.equal(validator.includes('--recursive'), false);
});

test('validator runs complete repository and release checks and builds the package', () => {
  for (const command of [
    "['ci', '--no-audit', '--no-fund']",
    "['run', 'check:node']",
    "['run', 'check']",
    "['--test', '--test-reporter=tap', '--test-concurrency=1', 'test/release-profile.test.mjs']",
    "['test', '--', '--test-reporter=tap', '--test-concurrency=1']",
    "['run', 'check:release']",
    "['run', 'test:release', '--', '--test-reporter=tap', '--test-concurrency=1']",
    "['scripts/import-release-0.1.0.mjs']",
    "['run', 'verify:release-generated']",
    "['run', 'verify']"
  ]) assert.ok(validator.includes(command), 'missing release validation command: ' + command);
  assert.ok(validator.includes('120 * 60 * 1000'));
  assert.ok(validator.includes('1900'));
  assert.ok(validator.includes('packageBytes'));
});

test('private font package files and diagnostics are not uploaded or retained', () => {
  assert.ok(workflow.includes('node scripts/validate-font-release-candidate.mjs'));
  assert.equal(workflow.includes('upload-artifact'), false);
  assert.equal(workflow.includes('create-release'), false);
  assert.equal(workflow.includes('deploy'), false);
  assert.ok(validator.includes("stdio: ['ignore', 'pipe', 'pipe']"));
  assert.ok(validator.includes('Private diagnostics withheld'));
  assert.ok(validator.includes('fs.rmSync(GENERATED_ROOT, { recursive: true, force: true })'));
  assert.doesNotMatch(validator, /GITHUB_TOKEN|BRIGHTDESK_GITHUB_APP_PRIVATE_KEY/);
});

test('release import diagnostics have a dedicated safe-category classifier', async () => {
  assert.match(validator, /export function classifySafeReleaseFailure/);
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: google-fonts stage failed (source-import-validation).'),
    'release-google-fonts-source-import-validation'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: microsoft-skeena-indigenous stage failed (microsoft-skeena-reserved-name-mismatch).'),
    'release-microsoft-skeena-indigenous-microsoft-skeena-reserved-name-mismatch'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: only 1,872 Google Fonts families passed; at least 1,900 are required.'),
    'google-family-count-1872-below-1900'
  );
  assert.equal(
    classifySafeReleaseFailure('arbitrary private path /runner/private/font.ttf and private family name'),
    'release-import-unknown'
  );
});

test('non-text release failures expose only allow-listed process metadata', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure({ signal: 'SIGKILL' }),
    'release-process-signal-sigkill'
  );
  assert.equal(
    classifySafeReleaseFailure({ spawnErrorCode: 'ETIMEDOUT' }),
    'release-process-spawn-etimedout'
  );
  assert.equal(
    classifySafeReleaseFailure({ exitCode: 137 }),
    'release-process-exit-137'
  );
});


test('new release importer failures preserve only the allowlisted stage when the category is unknown', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: google-fonts stage failed (new-unrecognised-private-category).'),
    'release-google-fonts-unclassified'
  );
  assert.equal(
    classifySafeReleaseFailure('arbitrary private path /runner/private/font.ttf and private family name'),
    'release-import-unknown'
  );
});

test('repository and release regression tests run before the large pinned source checkout', () => {
  const releaseTests = validator.indexOf("['run', 'test:release', '--', '--test-reporter=tap', '--test-concurrency=1']");
  const sourceCheckout = validator.indexOf("['submodule', 'update', '--init', '--depth', '1'");
  assert.ok(releaseTests >= 0);
  assert.ok(sourceCheckout > releaseTests);
});

test('release preflight exposes only safe pinned-source and filesystem categories', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: pinned Google Fonts source is missing.'),
    'google-source-missing'
  );
  assert.equal(
    classifySafeReleaseFailure('Google Fonts import: cannot read Google Fonts submodule revision: secret path withheld'),
    'google-source-revision-unreadable'
  );
  assert.equal(
    classifySafeReleaseFailure('Google Fonts import: Google Fonts source revision 1234567890abcdef does not match pinned revision fedcba0987654321.'),
    'google-source-revision-mismatch'
  );
  assert.equal(
    classifySafeReleaseFailure('Error: ENOENT: private path withheld'),
    'release-filesystem-enoent'
  );
});

test('unknown child-process diagnostics reveal only standard JavaScript error kinds', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(classifySafeReleaseFailure('TypeError: private details withheld'), 'release-process-type-error');
  assert.equal(classifySafeReleaseFailure('ReferenceError: private details withheld'), 'release-process-reference-error');
  assert.equal(classifySafeReleaseFailure('RangeError: private details withheld'), 'release-process-range-error');
  assert.equal(classifySafeReleaseFailure('AssertionError: private details withheld'), 'release-process-assertion-error');
});

test('unknown private package output is reduced to safe catalogue, manifest, module, memory or empty-output categories', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(classifySafeReleaseFailure('Font catalogue: private detail withheld'), 'release-catalogue-validation-unclassified');
  assert.equal(classifySafeReleaseFailure('Brightdesk font package manifest: private detail withheld'), 'release-package-manifest-validation-unclassified');
  assert.equal(classifySafeReleaseFailure('Error [ERR_MODULE_NOT_FOUND]: private detail withheld'), 'release-process-module-not-found');
  assert.equal(classifySafeReleaseFailure('FATAL ERROR: private detail withheld'), 'release-process-memory-exhausted');
  assert.equal(classifySafeReleaseFailure({exitCode:1,stderr:'',stdout:''}), 'release-process-empty-output');
});


test('release candidate verifies each pinned source submodule after the read-only checkout', () => {
  const expectedPins = [
    '06bfe0d62a98375cb09c942fa18e68bd32cff057',
    '56bcca3f2c1e4cb19458954f0e2bb4635960df91',
    '7d6ea003cd729cc1c54441d2c0406b587dee32da'
  ];
  for (const sha of expectedPins) assert.ok(validator.includes(sha));
  assert.match(validator, /SOURCE_SUBMODULE_PINS/);
  assert.match(validator, /source-submodule-checkout/);
  assert.match(validator, /rev-parse', 'HEAD/);
  assert.match(validator, /source-submodule-revision-mismatch/);
});

test('the first package-manifest generation check has a safe named failure stage', () => {
  assert.ok(validator.includes("'staged-package-manifest-generation'"));
  assert.ok(validator.includes("release-' + stage + '-'"));
});


test('generated catalogue and package-manifest validation groups are safely exposed', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  const categories = [
    'catalogue-reserved-name-validation',
    'catalogue-license-validation',
    'catalogue-license-unsupported-spdx',
    'catalogue-license-spdx-validation',
    'catalogue-license-url-validation',
    'catalogue-license-copyright-validation',
    'catalogue-license-author-validation',
    'catalogue-license-permission-metadata-validation',
    'catalogue-license-required-text-validation',
    'catalogue-license-text-path-validation',
    'catalogue-license-text-extension-validation',
    'catalogue-license-text-containment-validation',
    'catalogue-license-text-directory-missing-validation',
    'catalogue-license-text-directory-type-validation',
    'catalogue-license-text-symlink-validation',
    'catalogue-license-text-unsafe-path-validation',
    'catalogue-license-text-file-missing-validation',
    'catalogue-license-text-file-type-validation',
    'catalogue-license-text-file-empty-validation',
    'catalogue-face-metadata-validation',
    'catalogue-source-metadata-validation',
    'catalogue-asset-integrity-validation',
    'catalogue-structure-validation',
    'catalogue-family-metadata-validation',
    'catalogue-validation-unclassified',
    'package-manifest-path-validation',
    'package-manifest-count-validation',
    'package-manifest-content-validation',
    'package-manifest-validation-unclassified'
  ];
  for (const category of categories) {
    assert.equal(
      classifySafeReleaseFailure(
        'Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (' + category + ').'
      ),
      'release-staged-package-manifest-generation-' + category
    );
  }
});

test('reserved-name metadata failures are limited to safe fixed categories', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-reserved-name-flag-invalid).'),
    'release-staged-package-manifest-generation-catalogue-reserved-name-flag-invalid'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-face-details-reserved-names-invalid).'),
    'release-staged-package-manifest-generation-catalogue-face-details-reserved-names-invalid'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-face-details-reserved-names-duplicate).'),
    'release-staged-package-manifest-generation-catalogue-face-details-reserved-names-duplicate'
  );
});


test('OFL licence-validation categories are allowed without exposing private catalogue details', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-reserved-name-condition-missing).'),
    'release-staged-package-manifest-generation-catalogue-ofl-reserved-name-condition-missing'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-required-text-missing).'),
    'release-staged-package-manifest-generation-catalogue-ofl-required-text-missing'
  );
});

test('OFL Reserved Font Name clause failures are distinct from other required OFL text failures', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-reserved-name-condition-missing).'),
    'release-staged-package-manifest-generation-catalogue-ofl-reserved-name-condition-missing'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-required-text-missing).'),
    'release-staged-package-manifest-generation-catalogue-ofl-required-text-missing'
  );
});

test('OFL clause diagnostics expose only an allow-listed source class and public slug', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-reserved-name-condition-missing-google-examplefamily).'),
    'release-staged-package-manifest-generation-catalogue-ofl-reserved-name-condition-missing-google-examplefamily'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-reserved-name-condition-missing-skeena-source-unidentified).'),
    'release-staged-package-manifest-generation-catalogue-ofl-reserved-name-condition-missing-skeena-source-unidentified'
  );
});

test('OFL no-RFN missing-term diagnostics expose only a safe clause and public source slug', async () => {
  const { classifySafeReleaseFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-required-text-missing-same-license-redistribution-condition-google-leaguescript).'),
    'release-staged-package-manifest-generation-catalogue-ofl-required-text-missing-same-license-redistribution-condition-google-leaguescript'
  );
  assert.equal(
    classifySafeReleaseFailure('Brightdesk 0.1.0 font import: staged-package-manifest-generation stage failed (catalogue-ofl-required-text-missing-unclassified-source-unidentified).'),
    'release-staged-package-manifest-generation-catalogue-ofl-required-text-missing-unclassified-source-unidentified'
  );
});

test('private test failure summaries expose counts and numeric markers only', async () => {
  const { summarizeSafePrivateTestFailure } = await import('../scripts/validate-font-release-candidate.mjs');
  const privateOutput = [
    'TAP version 13',
    'not ok 7 - PRIVATE_FONT_FAMILY_AND_TEST_TITLE',
    "  error: 'private diagnostic text and /private/font/family/path.ttf'",
    "  name: 'AssertionError'",
    '  stack: |',
    '    at TestContext.<anonymous> (test/private-font-family.test.mjs:88:9)',
    '    at async TestContext.<anonymous> (node:internal/modules/runner:897:14)',
    "  location: 'file:///private/private-fonts/test/private-font-family.test.mjs:93:6'",
    'not ok 9 - PRIVATE_SECOND_TEST_TITLE',
    "  error: 'another private message'",
    "  name: 'TypeError'",
    '  stack: |',
    '    at TestContext.<anonymous> (test/private-import.test.mjs:144:3)',
    '# tests 30',
    '# pass 28',
    '# fail 2',
    '# skipped 0'
  ].join('\n');
  const summary = summarizeSafePrivateTestFailure(privateOutput);
  assert.equal(
    summary,
    'tests=30; passed=28; failed=2; skipped=0; failure_ordinals=7,9; assertion_lines=88,93,144; error_types=AssertionError,TypeError'
  );
  assert.doesNotMatch(summary, /PRIVATE_FONT|PRIVATE_SECOND|font-family|private diagnostic|private message|private\.mjs|font\/family|\.ttf/);
});

test('full repository and release test failures use the bounded private diagnostic summary', () => {
  assert.match(validator, /stage === 'full-test-suite' \|\| stage === 'release-test-suite'/);
  assert.match(validator, /summarizeSafePrivateTestFailure/);
  assert.match(validator, /safeSummary/);
  assert.match(validator, /Private diagnostics withheld/);
  assert.equal(validator.includes('console.error(error.stdout'), false);
  assert.equal(validator.includes('console.error(error.stderr'), false);
  assert.equal(validator.includes('console.error(error.message'), false);
});

