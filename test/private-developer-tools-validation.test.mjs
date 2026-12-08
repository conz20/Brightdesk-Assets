import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const workflow = readFileSync(
  new URL('../.github/workflows/developer-tools-pr19-cross-platform.yml', import.meta.url),
  'utf8'
);
const validator = readFileSync(
  new URL('../scripts/validate-private-developer-tools.ps1', import.meta.url),
  'utf8'
);

const expectedSha = 'f6f23f3fa5bbb4147becbe586be93ef9bcc5d08f';
const expectedVoiceSha = 'ad16ef2ae88370e689d92adc5f0fa8223945df87';
const expectedToDoSha = '006236a879e159635d5402d5bb5c300777941b50';
const branch = 'automation/developer-tools-cross-platform-2026-12-03';

test('private validator is owner-only and runs only on its dedicated push branch', () => {
  assert.match(workflow, new RegExp('branches:\\s*\\n\\s+- ' + branch));
  assert.match(workflow, /if:\s*github\.actor\s*==\s*'conz20'\s*&&\s*github\.ref\s*==\s*'refs\/heads\//);
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*read/);
  assert.doesNotMatch(workflow, /^\s*(?:pull_request|pull_request_target|workflow_dispatch|schedule):/m);
});

test('the hosted test matrix uses only standard Linux, Windows and macOS runners', () => {
  assert.match(workflow, /os:\s*\[ubuntu-latest,\s*windows-latest,\s*macos-latest\]/);
  assert.doesNotMatch(workflow, /self-hosted|larger-runner|2xl|4xl/i);
  assert.match(workflow, /fail-fast:\s*false/);
});

test('Printing-specific syntax and regression checks run before private read access', () => {
  const syntaxIndex = workflow.indexOf('- name: Check Printing validator and test syntax');
  const publicTestIndex = workflow.indexOf('- name: Test Printing-specific public validation before private access');
  const privateTokenIndex = workflow.indexOf('- name: Create short-lived read-only token for Brightdesk Printing');
  assert.ok(syntaxIndex >= 0);
  assert.ok(publicTestIndex > syntaxIndex);
  assert.ok(privateTokenIndex > publicTestIndex);
  const publicStep = workflow.slice(publicTestIndex, privateTokenIndex);
  assert.ok(publicStep.includes('node --test test/private-printing-validation.test.mjs'));
});

test('private access is read-only and private files never leave the hosted runner', () => {
  const tokenStep = workflow.slice(
    workflow.indexOf('- name: Create short-lived read-only private repository token'),
    workflow.indexOf('- name: Check out the exact private Developer Tools revision')
  );
  assert.ok(tokenStep.includes('repositories: |'));
  for (const repository of ['Brightdesk-Developer-Tools', 'Brightdesk-Common-Libs', 'Brightdesk-Common-Actions', 'Brightdesk-Notes', 'Brightdesk-Voice', 'Brightdesk-Fonts', 'Brightdesk-Release-Tools', 'Brightdesk-Localization', 'Brightdesk-Type-Preview', 'Brightdesk-Archives', 'Brightdesk-Engine', 'Brightdesk-To-Do', 'Brightdesk-Workspace']) {
    assert.ok(tokenStep.includes('            ' + repository), 'missing read-scoped repository: ' + repository);
  }
  assert.ok(tokenStep.includes('permission-contents: read'));
  assert.ok(!tokenStep.includes('permission-contents: write'));
  assert.ok(!tokenStep.includes('permission-issues: write'));
  assert.ok(!tokenStep.includes('permission-pull-requests: write'));
  assert.ok(tokenStep.includes('actions/create-github-app-token@f418cff399f7aef4c2f0ad47e25ca7a6abbdd6fc'));
  assert.ok(!workflow.includes('upload-artifact'));
  assert.ok(!workflow.includes('private-todo/package-lock.json'));
  assert.ok(!workflow.includes('private-todo/reports/release'));
  assert.ok(!workflow.includes('private-workspace/package-lock.json'));
  assert.ok(!workflow.includes('private-workspace/reports/release'));
});
test('private checkout is pinned to the reviewed SHA and does not persist credentials', () => {
  assert.match(workflow, new RegExp('ref:\\s*' + expectedSha));
  assert.match(workflow, /token:\s*\$\{\{\s*steps\.private-read\.outputs\.token\s*\}\}/);
  assert.match(workflow, /path:\s*private-developer-tools/);
  assert.match(workflow, /persist-credentials:\s*false/);
  assert.match(workflow, new RegExp('BRIGHTDESK_EXPECTED_SHA:\\s*' + expectedSha));
});

test('Developer Tools cross-platform workflow is valid YAML', async () => {
  const { spawnSync } = await import('node:child_process');
  const result = spawnSync(
    'ruby',
    ['-e', 'require "yaml"; YAML.parse(STDIN.read)'],
    { input: workflow, encoding: 'utf8', timeout: 10_000 }
  );
  assert.equal(result.error, undefined, result.error?.message);
  assert.equal(result.status, 0, result.stderr || 'Workflow YAML parse failed.');
});

test('all workflow actions use reviewed immutable release SHAs', () => {
  const checkoutRefs = workflow.split('\n')
    .filter((line) => line.includes('uses: actions/checkout@'))
    .map((line) => line.slice(line.indexOf('actions/checkout@') + 'actions/checkout@'.length).trim().split(/\s|#/)[0]);
  assert.equal(checkoutRefs.length, 20);
  assert.ok(checkoutRefs.every((ref) => /^[a-f0-9]{40}$/.test(ref)));
  assert.match(workflow, /actions\/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce/);
  assert.match(workflow, /actions\/setup-python@6d4fd22b20465ccc0f7354476588e8df7c9ca0e0/);
});

test('private validation checks exact revisions and versions, then runs locked tests', () => {
  assert.ok(validator.includes(expectedSha));
  assert.match(validator, /rev-parse HEAD/);
  assert.match(validator, /v26\.14\.0/);
  assert.match(validator, /Python 3\.15\.2/);
  assert.match(validator, /npmCommand[\s\S]*?ci[\s\S]*?--ignore-scripts[\s\S]*?--no-audit[\s\S]*?--no-fund/);
  assert.match(validator, /npmCommand[\s\S]*?run[\s\S]*?check:node/);
  assert.match(validator, /npmCommand[\s\S]*?run[\s\S]*?check/);
  assert.match(validator, /Invoke-NodeTestSuite/);
  assert.match(validator, /node --test --test-reporter=tap/);
  assert.match(validator, /Private Node test bucket/);
  assert.match(validator, /allowedErrorNames/);
  assert.match(validator, /allowedErrorCodes/);
  assert.match(validator, /allowedFailureTypes/);
  assert.match(validator, /error types: /);
  assert.match(validator, /error codes: /);
  assert.match(validator, /raw diagnostics withheld/);
  assert.match(validator, /npmCommand[\s\S]*?test/);
  assert.match(validator, /python[\s\S]*?unittest[\s\S]*?discover/);
  assert.match(validator, /Invoke-PythonAuditTests/);
  assert.match(validator, /Private Python test bucket/);
});

test('private command output is temporary, removed and never printed', () => {
  assert.match(validator, /GetTempPath/);
  assert.match(validator, /\*>\s*\$logPath/);
  assert.match(validator, /Remove-Item\s+-LiteralPath\s+\$logPath/);
  assert.match(validator, /Remove-Item\s+-LiteralPath\s+\$logDirectory\s+-Recurse\s+-Force/);
  assert.match(validator, /Private diagnostics have been withheld/);
  assert.doesNotMatch(validator, /Write-Output\s+.*logPath|Write-Output\s+.*tapText|Write-Output\s+.*relativePath|Write-Output\s+.*testText|Get-Content\s+.*logPath/);
  assert.doesNotMatch(validator, /GITHUB_TOKEN|private-read|secrets\./);
});


const EXPECTED_AUDIT_REPOSITORIES = [
  'Brightdesk-AI',
  'Brightdesk-Archives',
  'Brightdesk-Assets',
  'Brightdesk-Common-Actions',
  'Brightdesk-Common-Libs',
  'Brightdesk-Database',
  'Brightdesk-Decks',
  'Brightdesk-Design-System',
  'Brightdesk-Developer-Tools',
  'Brightdesk-Engine',
  'Brightdesk-Extensions',
  'Brightdesk-Fonts',
  'Brightdesk-Forms',
  'Brightdesk-Lists',
  'Brightdesk-Localization',
  'Brightdesk-Notes',
  'Brightdesk-Pages',
  'Brightdesk-Planner',
  'Brightdesk-Printing',
  'Brightdesk-Release-Tools',
  'Brightdesk-Resource-Delivery',
  'Brightdesk-Services',
  'Brightdesk-Sheets',
  'Brightdesk-suite',
  'Brightdesk-To-Do',
  'Brightdesk-Type-Preview',
  'Brightdesk-Voice',
  'Brightdesk-Wiki',
  'Brightdesk-Workspace'
];

test('live toolchain audit token is limited to the approved 29 repositories and Contents read', () => {
  const marker = '- name: Create short-lived read-only token for the 29-repository audit';
  const start = workflow.indexOf(marker);
  assert.ok(start >= 0);
  const end = workflow.indexOf('- name: Run live read-only 29-repository toolchain audit', start);
  const tokenStep = workflow.slice(start, end);
  for (const repository of EXPECTED_AUDIT_REPOSITORIES) {
    assert.ok(tokenStep.includes('\n            ' + repository), 'missing approved repository: ' + repository);
  }
  assert.equal((tokenStep.match(/^            Brightdesk-[A-Za-z0-9-]+$/gm) ?? []).length, 29);
  assert.ok(tokenStep.includes('            Brightdesk-suite'));
  assert.match(tokenStep, /if: matrix\.os == 'ubuntu-latest'/);
  assert.match(tokenStep, /permission-contents: read/);
  assert.doesNotMatch(tokenStep, /permission-[a-z-]+: write/);
  assert.doesNotMatch(tokenStep, /permission-(?:issues|pull-requests|actions|administration):/);
  assert.ok(workflow.indexOf('Validate the private revision without publishing diagnostics') < start);
});

test('live portfolio audit is Ubuntu-only and uses the temporary read-only token', () => {
  const marker = '- name: Run live read-only 29-repository toolchain audit';
  const start = workflow.indexOf(marker);
  assert.ok(start >= 0);
  const nextStep = workflow.indexOf('\n      - name:', start + marker.length);
  const step = workflow.slice(start, nextStep >= 0 ? nextStep : undefined);
  assert.match(step, /if: matrix\.os == 'ubuntu-latest'/);
  assert.match(step, /GH_TOKEN: \$\{\{\s*steps\.portfolio-read\.outputs\.token\s*\}\}/);
  assert.match(step, /brightdesk-dev\.mjs toolchains --json/);
  assert.match(step, /summarize-private-toolchain-audit\.mjs/);
  assert.match(step, /trap 'rm -f "\$audit_report"' EXIT/);
  assert.doesNotMatch(step, /upload-artifact|echo\s+.*GH_TOKEN|printf\s+.*GH_TOKEN/i);
});


const expectedDashboardSha = 'b6bfe220b666402a6aaaef3aedfbf799292d13cc';
const dashboardValidator = readFileSync(
  new URL('../scripts/validate-private-developer-tools-pr18.ps1', import.meta.url),
  'utf8'
);

test('dashboard PR #18 checkout is pinned and uses Node 26.14.0 on all three platforms', () => {
  assert.match(workflow, new RegExp('ref:\\s*' + expectedDashboardSha));
  assert.match(workflow, /path:\s*private-developer-tools-pr18/);
  assert.match(workflow, /BRIGHTDESK_EXPECTED_DASHBOARD_SHA:\s*/);
  assert.match(workflow, /node-version:\s*26\.14\.0/);
  assert.match(workflow, /run:\s*\.\/scripts\/validate-private-developer-tools-pr18\.ps1/);
  assert.match(workflow, /id:\s*dashboard-pr18-checkout/);
  assert.match(workflow, /id:\s*dashboard-pr18-node/);
  assert.match(workflow, /if:\s*always\(\)\s*&&\s*steps\.dashboard-pr18-checkout\.outcome\s*==\s*'success'/);
  assert.match(workflow, /if:\s*always\(\)[^\n]*steps\.dashboard-pr18-node\.outcome\s*==\s*'success'/);
  assert.match(workflow, /os:\s*\[ubuntu-latest,\s*windows-latest,\s*macos-latest\]/);
});

test('dashboard PR #18 validator runs locked install, runtime, syntax and tests without exposing output', () => {
  assert.ok(dashboardValidator.includes(expectedDashboardSha));
  assert.match(dashboardValidator, /git rev-parse HEAD/);
  assert.match(dashboardValidator, /v26\.14\.0/);
  assert.match(dashboardValidator, /npmCommand[\s\S]*?ci[\s\S]*?--ignore-scripts[\s\S]*?--no-audit[\s\S]*?--no-fund/);
  assert.match(dashboardValidator, /npmCommand[\s\S]*?run[\s\S]*?check:node/);
  assert.match(dashboardValidator, /npmCommand[\s\S]*?run[\s\S]*?check/);
  assert.match(dashboardValidator, /npmCommand[\s\S]*?test/);
  assert.match(dashboardValidator, /\*>\s*\$logPath/);
  assert.match(dashboardValidator, /Remove-Item\s+-LiteralPath\s+\$logDirectory\s+-Recurse\s+-Force/);
  assert.doesNotMatch(dashboardValidator, /Get-Content|Write-Output\s+.*logPath|GITHUB_TOKEN|private-read/);
});


const expectedCodexSkillSha = '50b857ab139eb093b2561f7721acb1352f94197c';
const expectedIssueTriageSha = '4c28cab2bb3d6a1983935ba989635f512c2e2bd5';
const codexSkillValidator = readFileSync(
  new URL('../scripts/validate-private-developer-tools-pr20.ps1', import.meta.url),
  'utf8'
);
const issueTriageValidator = readFileSync(
  new URL('../scripts/validate-private-developer-tools-pr21.ps1', import.meta.url),
  'utf8'
);

test('Codex skill PR #20 is pinned to the reconciled exact head on all three platforms', () => {
  assert.match(workflow, new RegExp('ref:\\s*' + expectedCodexSkillSha));
  assert.match(workflow, /BRIGHTDESK_EXPECTED_SKILL_SHA:\s*/);
  assert.match(workflow, /validate-private-developer-tools-pr20\.ps1/);
  assert.match(workflow, /os:\s*\[ubuntu-latest,\s*windows-latest,\s*macos-latest\]/);
  assert.ok(codexSkillValidator.includes(expectedCodexSkillSha));
  assert.ok(codexSkillValidator.includes('.agents/skills/brightdesk-engineering/SKILL.md'));
  assert.equal((codexSkillValidator.match(/\.github\/skills\//g) ?? []).length, 7);
  assert.match(codexSkillValidator, /git rev-parse HEAD/);
  assert.match(codexSkillValidator, /brightdesk-release-readiness/);
});

test('issue-triage PR #21 is pinned and runs the Node 26.14.0 checks on all three platforms', () => {
  assert.match(workflow, new RegExp('ref:\\s*' + expectedIssueTriageSha));
  assert.match(workflow, /BRIGHTDESK_EXPECTED_ISSUE_SHA:\s*/);
  assert.match(workflow, /validate-private-developer-tools-pr21\.ps1/);
  assert.match(workflow, /node-version:\s*26\.14\.0/);
  assert.ok(issueTriageValidator.includes(expectedIssueTriageSha));
  assert.match(issueTriageValidator, /v26\.14\.0/);
  assert.match(issueTriageValidator, /git rev-parse HEAD/);
  assert.match(issueTriageValidator, /npmCommand[\s\S]*?ci[\s\S]*?--ignore-scripts[\s\S]*?--no-audit[\s\S]*?--no-fund/);
  assert.match(issueTriageValidator, /npmCommand[\s\S]*?run[\s\S]*?check:node/);
  assert.match(issueTriageValidator, /npmCommand[\s\S]*?run[\s\S]*?check/);
  assert.match(issueTriageValidator, /npmCommand[\s\S]*?test/);
  assert.match(issueTriageValidator, /\*>\s*\$logPath/);
  assert.doesNotMatch(issueTriageValidator, /GITHUB_TOKEN|private-read/);
});

test('Voice Rust capture compiler errors are safely classified by diagnostic code', () => {
  assert.ok(workflow.includes("grep -Eq 'error\\[E[0-9]+\\]'"));
  assert.ok(workflow.includes("grep -Eo 'error\\[E[0-9]+\\]'"));
  assert.ok(workflow.includes("sed 's/error\\[/Rust compiler diagnostic /; s/\\]//'"));
});


test('Voice Rust diagnostics expose a source line number without exposing private paths or source text', () => {
  assert.ok(workflow.includes("grep -Eo -- '--> [^:]+:[0-9]+:[0-9]+'"));
  assert.ok(workflow.includes("sed -E 's/.*:([0-9]+):[0-9]+$/Rust source line \\1/'"));
});


test('Voice audio input configuration test reports only safe failure names and counts', async () => {
  const marker = '- name: Test Voice Rust audio-input-config';
  const start = workflow.indexOf(marker);
  const end = workflow.indexOf('- name:', start + 10);
  assert.ok(start >= 0);
  const step = workflow.slice(start, end);
  const { readFileSync } = await import('node:fs');
  const runner = readFileSync(
    new URL('../scripts/voice-rust-test-runner.mjs', import.meta.url),
    'utf8'
  );
  assert.ok(step.includes('node "$GITHUB_WORKSPACE/scripts/voice-rust-test-runner.mjs" input_config'));
  assert.ok(runner.includes("'input_config'"));
  assert.ok(runner.includes('Voice failing test:'));
  assert.ok(runner.includes('Voice test summary:'));
  assert.ok(runner.includes('private diagnostics withheld'));
  assert.doesNotMatch(step, /cargo test|cat |tee |upload-artifact/);
});

test('Voice checkout uses the latest merged main snapshot rather than the superseded PR head', () => {
  const checkoutStart = workflow.indexOf('- name: Check out merged Brightdesk Voice main snapshot');
  const checkoutEnd = workflow.indexOf('- name:', checkoutStart + 10);
  assert.ok(checkoutStart >= 0);
  const checkout = workflow.slice(checkoutStart, checkoutEnd);
  assert.ok(checkout.includes('ref: ' + expectedVoiceSha));
  assert.ok(checkout.includes('repository: conz20/Brightdesk-Voice'));
  assert.ok(checkout.includes('repository: conz20/Brightdesk-Voice'));
  assert.ok(checkout.includes('persist-credentials: false'));
  assert.ok(workflow.includes('Verify merged Brightdesk Voice main snapshot'));
  assert.ok(workflow.includes('git rev-parse HEAD'));
  assert.ok(workflow.includes(expectedVoiceSha));
});

test('validates Printing native helpers only on their matching GitHub-hosted platforms', () => {
  const marker = '- name: Validate private Printing PR #6 Node tests on Linux';
  const start = workflow.indexOf(marker);
  const end = workflow.indexOf('\n      - name:', start + marker.length);
  assert.ok(start >= 0);
  const step = workflow.slice(start, end < 0 ? workflow.length : end);
  assert.ok(step.includes("if: matrix.os == 'ubuntu-latest'"));
  assert.ok(step.includes('node scripts/validate-private-printing.mjs'));
  assert.ok(workflow.includes('runs-on: ${{ matrix.os }}'));
  assert.ok(workflow.includes('Install pinned Swift 6.4.3 using official Swiftly'));
  assert.ok(workflow.includes('Validate private Printing PR #6 native macOS helper'));
  assert.ok(workflow.includes('Validate private Printing PR #6 native Windows helper'));
  assert.doesNotMatch(workflow, /runs-on:\s*\[self-hosted/);
});


test('To Do PR #37 checkout and verification use the exact security-patched head', () => {
  const checkoutStart = workflow.indexOf('- name: Check out exact private To Do PR #37');
  const checkoutEnd = workflow.indexOf('- name:', checkoutStart + 10);
  const verifyStart = workflow.indexOf('- name: Verify exact To Do PR #37 revision');
  const verifyEnd = workflow.indexOf('- name:', verifyStart + 10);
  assert.ok(checkoutStart >= 0 && checkoutEnd > checkoutStart);
  assert.ok(verifyStart > checkoutEnd && verifyEnd > verifyStart);
  const checkout = workflow.slice(checkoutStart, checkoutEnd);
  const verification = workflow.slice(verifyStart, verifyEnd);
  assert.ok(checkout.includes('repository: conz20/Brightdesk-To-Do'));
  assert.ok(checkout.includes('ref: ' + expectedToDoSha));
  assert.ok(verification.includes(expectedToDoSha));
  assert.ok(verification.includes('git rev-parse HEAD'));
});
