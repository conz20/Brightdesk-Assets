import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PROJECT4_ALLOWED_REPOSITORIES } from "../.github/actions/project4-event-dispatch/dispatch.mjs";

const workflow = fs.readFileSync(
  new URL('../.github/workflows/brightdesk-project4-monitor.yml', import.meta.url),
  'utf8'
);

function workflowStep(name) {
  const start = workflow.indexOf('- name: ' + name);
  if (start < 0) return null;
  const next = workflow.indexOf('\n      - name:', start + 1);
  return workflow.slice(start, next < 0 ? workflow.length : next);
}

test('Project #4 workflow permits owner-only branch validation and protected-main reconciliation', () => {
  const expectedJobGuardPrefix = "if: (github.ref == 'refs/heads/automation/project4-public-runner' && (github.event_name == 'push' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20'))) || (github.ref == 'refs/heads/main' && (github.event_name == 'push' || github.event_name == 'schedule' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20')";

  assert.ok(workflow.includes(expectedJobGuardPrefix));
  assert.ok(workflow.includes("github.event_name == 'repository_dispatch' && github.actor == 'conz20'"));
  assert.ok(workflow.includes("github.event.action == 'brightdesk_project4_source_activity'"));
  assert.ok(workflow.includes("github.event.client_payload.schema_version == 1"));
  const repositoryAllowlist = workflow.match(/contains\(fromJSON\('([^']+)'\), github\.event\.client_payload\.repository\)/);
  const activityAllowlist = workflow.match(/contains\(fromJSON\('([^']+)'\), github\.event\.client_payload\.activity\)/);
  assert.ok(repositoryAllowlist, "dispatch checks the source repository allowlist");
  assert.ok(activityAllowlist, "dispatch checks the source activity allowlist");
  const repositories = JSON.parse(repositoryAllowlist[1]);
  const activities = JSON.parse(activityAllowlist[1]);
  assert.deepEqual([...repositories].sort(), [...PROJECT4_ALLOWED_REPOSITORIES].sort(),
    "the Project #4 receiver must enforce the same exact repository allowlist as the event sender");
  assert.equal(repositories.length, 29);
  assert.equal(new Set(repositories).size, 29);
  assert.ok(repositories.includes("conz20/Brightdesk-Archives"));
  assert.ok(activities.includes("push"));
  assert.ok(activities.includes("pull_request_review"));
  assert.ok(activities.includes("check_suite"));
  assert.ok(activities.includes("release"));
  assert.ok(activities.includes("workflow_run"));
  assert.ok(workflow.includes("workflow_dispatch:"));
  assert.ok(workflow.includes("repository_dispatch:"));
  assert.ok(workflow.includes("brightdesk_project4_source_activity"));
  assert.ok(workflow.includes("github.event.client_payload.schema_version == 1"));
  assert.ok(workflow.includes("github.event.client_payload.repository"));
  assert.ok(workflow.includes("github.event.client_payload.activity"));
  assert.doesNotMatch(workflow, /^\s*issue_comment:/m);
  const dispatch = workflow.slice(workflow.indexOf('  workflow_dispatch:'), workflow.indexOf('\npermissions:'));
  assert.ok(dispatch.includes('apply:'));
  assert.ok(dispatch.includes('default: false'));
  assert.doesNotMatch(workflow, /\/project4 apply|issue_comment:/);
  assert.match(workflow, /push:\s*\n\s+branches:\s*\n\s+-\s+automation\/project4-public-runner/);
  assert.doesNotMatch(workflow, /^\s*(?:pull_request|pull_request_target):/m);
});

test('manual feature-branch validation is owner-only, dry-run, and has no Project token path', () => {
  const token = workflowStep('Create short-lived validation read token');
  const monitor = workflowStep('Run the Project #4 monitor on the protected main branch');
  assert.ok(token);
  assert.ok(monitor);
  assert.ok(token.includes("github.event_name == 'workflow_dispatch' && github.actor == 'conz20'"));
  assert.ok(token.includes("github.ref == 'refs/heads/automation/project4-public-runner'"));
  assert.doesNotMatch(token, /permission-(?:checks|commit-statuses|statuses|projects):/);
  assert.ok(monitor.includes("if: github.ref == 'refs/heads/main'"));
  assert.ok(monitor.includes('BRIGHTDESK_PROJECT_TOKEN:'));
  assert.doesNotMatch(workflowStep('Run focused monitor tests without publishing private diagnostics'), /BRIGHTDESK_PROJECT_TOKEN/);
});

test('10-minute Project #4 schedule is protected-main only and uses the exact 29-repository read scope', () => {
  assert.ok(workflow.includes('cron: "*/10 * * * *"'));
  assert.ok(workflow.includes('timezone: "Australia/Sydney"'));

  const monitorToken = workflowStep('Create short-lived portfolio read token for main monitoring');
  assert.ok(monitorToken, 'protected-main monitor token step exists');
  const repositoryBlock = monitorToken.match(/repositories:\\s*\\n((?:\\s+[A-Za-z0-9._-]+\\s*\\n)+)/);
  assert.ok(repositoryBlock, 'the central monitor token has an explicit repository allowlist');
  const scopedRepositories = repositoryBlock[1]
    .trim()
    .split(/\\r?\\n/)
    .map((name) => 'conz20/' + name.trim())
    .sort();
  assert.deepEqual(scopedRepositories, [...PROJECT4_ALLOWED_REPOSITORIES].sort(),
    'the Actions App token scope must exactly match the event sender and receiver allowlist');
  assert.equal(scopedRepositories.length, 29);
  assert.ok(monitorToken.includes('permission-contents: read'));
  assert.ok(monitorToken.includes('permission-issues: read'));
  assert.ok(monitorToken.includes('permission-pull-requests: read'));
  assert.ok(monitorToken.includes('permission-checks: read'));
  assert.ok(monitorToken.includes('permission-statuses: read'));
  assert.doesNotMatch(monitorToken, /permission-(?:contents|issues|pull-requests|checks|statuses): write/);
  const dispatch = workflow.slice(workflow.indexOf('  workflow_dispatch:'), workflow.indexOf('\npermissions:'));
  assert.ok(dispatch.includes('apply:'));
  assert.ok(dispatch.includes('default: false'));
  const monitor = workflowStep('Run the Project #4 monitor on the protected main branch');
  assert.ok(monitor);
  assert.ok(monitor.includes("github.ref != 'refs/heads/main'"));
  assert.ok(monitor.includes("github.event_name == 'push'"));
  assert.ok(monitor.includes("github.event_name == 'workflow_dispatch' && inputs.apply != true"));
  assert.equal(workflow.includes('/project4 apply'), false);
  assert.equal(workflow.includes('issue_comment:'), false);
  assert.equal(workflow.includes('actions: write'), false);
  assert.equal(workflowStep('Re-enable the existing Project #4 daily workflow'), null);
  assert.equal(workflow.includes('keep-project4-schedule-active'), false);
});

test('validation push token is Contents-read-only and limited to the approved private test repositories', () => {
  const step = workflowStep('Create short-lived validation read token');
  assert.ok(step);
  assert.ok(step.includes("if: github.ref == 'refs/heads/automation/project4-public-runner'"));
  assert.ok(step.includes("github.event_name == 'push'"));
  assert.ok(step.includes("github.event_name == 'workflow_dispatch' && github.actor == 'conz20'"));
  assert.ok(step.includes('Brightdesk-AI'));
  assert.ok(step.includes('Brightdesk-Developer-Tools'));
  assert.doesNotMatch(step, /Brightdesk-Engine/);
  assert.ok(step.includes('permission-contents: read'));
  assert.equal(step.includes('permission-issues:'), false);
  assert.equal(step.includes('permission-pull-requests:'), false);
  assert.equal(step.includes('permission-checks:'), false);
  assert.equal(step.includes('permission-statuses:'), false);
});

test('portfolio read token is reserved for protected main monitoring', () => {
  const step = workflowStep('Create short-lived portfolio read token for main monitoring');
  assert.ok(step);
  assert.ok(step.includes("if: github.ref == 'refs/heads/main'"));
  assert.ok(step.includes('permission-contents: read'));
  assert.ok(step.includes('permission-issues: read'));
  assert.ok(step.includes('permission-pull-requests: read'));
  assert.ok(step.includes('permission-checks: read'));
  assert.ok(step.includes('permission-statuses: read'));
  assert.doesNotMatch(step, /permission-(?:contents|issues|pull-requests|checks|statuses): write/);
});

test('Project #4 branch validation checks only the three required private source checkouts', () => {
  const ai = workflowStep('Check out the private monitor source for branch validation');
  const pr18 = workflowStep('Check out private Developer Tools PR #18');
  const pr19 = workflowStep('Check out private Developer Tools PR #19');
  assert.ok(ai);
  assert.ok(pr18);
  assert.ok(pr19);
  assert.equal(workflowStep('Check out private Engine PR #17'), null);
  assert.ok(ai.includes('repository: conz20/Brightdesk-AI'));
  assert.ok(ai.includes('persist-credentials: false'));
  assert.ok(pr18.includes('ref: refs/pull/18/head'));
  assert.ok(pr19.includes('ref: refs/pull/19/head'));
  assert.ok(pr18.includes('persist-credentials: false'));
  assert.ok(pr19.includes('persist-credentials: false'));
});

test('PR #18 and PR #19 use their own pinned Node.js runtime files', () => {
  const pr18 = workflowStep('Set up the PR #18 pinned Node.js runtime');
  const pr19 = workflowStep('Set up the PR #19 pinned Node.js runtime');
  const python = workflowStep('Set up the PR #19 Python audit runtime');
  assert.ok(pr18?.includes('node-version-file: developer-tools-pr18/.nvmrc'));
  assert.ok(pr19?.includes('node-version-file: developer-tools-pr19/.nvmrc'));
  assert.ok(python?.includes('python-version-file: developer-tools-pr19/.python-version'));
});

test('branch validation tests receive no board write token or portfolio read token', () => {
  const ai = workflowStep('Run focused monitor tests without publishing private diagnostics');
  const pr18 = workflowStep('Run private Developer Tools PR #18 checks');
  const pr19 = workflowStep('Run private Developer Tools PR #19 Node checks');
  const python = workflowStep('Run private Developer Tools PR #19 Python audit tests');
  for (const step of [ai, pr18, pr19, python]) {
    assert.ok(step);
    assert.doesNotMatch(step, /BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
  }
});

test('private test steps suppress raw diagnostics from the public runner logs', () => {
  const steps = [
    workflowStep('Run focused monitor tests without publishing private diagnostics'),
    workflowStep('Run private Developer Tools PR #18 checks'),
    workflowStep('Run private Developer Tools PR #19 Node checks'),
    workflowStep('Run private Developer Tools PR #19 Python audit tests')
  ];
  for (const step of steps) {
    assert.ok(step);
    assert.ok(step.includes('Private') || step.includes('diagnostics withheld'));
  }
  assert.ok(steps[0].includes('node --test --test-reporter=tap'));
  assert.ok(steps[1].includes('node --test --test-reporter=tap'));
  assert.ok(steps[2].includes('node --test --test-reporter=tap'));
  assert.ok(steps[3].includes('Names, paths and diagnostics withheld'));
});

test('PR #18 private validation identifies the failed stage without printing private logs', () => {
  const step = workflowStep('Run private Developer Tools PR #18 checks');
  assert.ok(step);
  for (const stage of ['dependency installation', 'Node version check', 'syntax checks', 'isolated test bucket', 'complete test suite']) {
    assert.ok(step.includes(stage), stage + ' stage label');
  }
  assert.ok(step.includes('Private diagnostics withheld from public logs'));
  assert.doesNotMatch(step, /cat "\$ci_log"|cat "\$tap_log"|tee .*\.log/);
});

test('Project #4 board writes stay on protected main and accept only authenticated source dispatches', () => {
  const runtime = workflowStep('Set up Brightdesk-AI Node.js 24.22.2 for monitor execution');
  const step = workflowStep('Run the Project #4 monitor on the protected main branch');
  assert.ok(runtime);
  assert.ok(step);
  assert.ok(runtime.includes('node-version: "24.22.2"'));
  assert.ok(runtime.includes("if: github.ref == 'refs/heads/automation/project4-public-runner' && (github.event_name == 'push' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20')) || github.ref == 'refs/heads/main'"));
  assert.ok(workflow.indexOf(runtime) < workflow.indexOf(step));
  assert.ok(step.includes("if: github.ref == 'refs/heads/main'"));
  assert.ok(step.includes('BRIGHTDESK_PROJECT_TOKEN:'));
  assert.ok(step.includes("github.ref != 'refs/heads/main'"));
  assert.ok(step.includes("github.event_name == 'push'"));
  assert.ok(step.includes("inputs.apply != true"));
  const dryRunLine = step.split("\n").find(line => line.includes("PROJECT4_DRY_RUN:"));
  assert.ok(dryRunLine);
  assert.equal(dryRunLine.includes("repository_dispatch"), false, "approved repository activity dispatches reconcile on protected main");
  assert.ok(step.includes('PROJECT4_SAFE_PUBLIC_LOGS: "true"'));
  assert.equal(step.includes('/project4 apply'), false);
  assert.equal(workflowStep('Run focused monitor tests without publishing private diagnostics').includes('BRIGHTDESK_PROJECT_TOKEN'), false);
});

test('validation push checkouts and test commands never receive the Project board token', () => {
  const steps = [
    workflowStep('Run focused monitor tests without publishing private diagnostics'),
    workflowStep('Run private Developer Tools PR #18 checks'),
    workflowStep('Run private Developer Tools PR #19 Node checks'),
    workflowStep('Run private Developer Tools PR #19 Python audit tests'),
  ];
  for (const step of steps) {
    assert.ok(step);
    assert.doesNotMatch(step, /BRIGHTDESK_PROJECT_TOKEN/);
  }
});


test('PR #18 validation isolates unit-test files and reports only a safe failing bucket number', () => {
  const step = workflowStep('Run private Developer Tools PR #18 checks');
  assert.ok(step);
  assert.ok(step.includes("mapfile -t test_files"));
  assert.ok(step.includes('isolated test bucket'));
  assert.ok(step.includes('dashboard test case index(es) failed'));
  assert.ok(step.includes('dashboard assertion line number(s)'));
  assert.ok(step.includes('pull-request-dashboard[.]test[.]mjs:[0-9]+:[0-9]+'));
  assert.ok(step.includes("awk -F: '{print $(NF-1)}'"));
  assert.ok(step.includes('Private diagnostics withheld'));
  assert.doesNotMatch(step, /cat "\$tap_log"|not ok [0-9]+ - /);
});

test('reports exact source commit ids only after the three private validation checkouts', () => {
  const step = workflowStep('Report exact private PR heads validated');
  assert.ok(step);
  assert.equal(workflowStep('Check out private Engine PR #17'), null);
  for (const checkout of ['brightdesk-ai', 'developer-tools-pr18', 'developer-tools-pr19']) {
    assert.ok(step.includes('git -C ' + checkout + ' rev-parse HEAD'));
  }
  assert.ok(step.includes('^[a-f0-9]{40}$'));
  assert.ok(step.includes('Private validation revisions:'));
  assert.doesNotMatch(step, /Engine PR #17|engine-pr17/);
});

test('PR #19 Node validation isolates test files and reports only safe line numbers', () => {
  const step = workflowStep('Run private Developer Tools PR #19 Node checks');
  assert.ok(step);
  assert.ok(step.includes("mapfile -t test_files"));
  assert.ok(step.includes('isolated test files:'));
  assert.ok(step.includes('isolated test bucket'));
  assert.ok(step.includes('toolchain-audit[.]test[.]mjs:[0-9]+:[0-9]+'));
  assert.ok(step.includes('awk -F:'));
  assert.ok(step.includes('Private diagnostics withheld'));
  assert.doesNotMatch(step, /cat "\$tap_log"|not ok [0-9]+ - /);
});

test('PR #19 Node validation isolates test files and reports only safe toolchain-audit case ids', () => {
  const step = workflowStep('Run private Developer Tools PR #19 Node checks');
  assert.ok(step);
  assert.ok(step.includes("mapfile -t test_files"));
  assert.ok(step.includes('isolated test files:'));
  assert.ok(step.includes('isolated test bucket'));
  assert.ok(step.includes('toolchain-audit test case id(s)'));
  assert.ok(step.includes('toolchain-audit assertion line number(s)'));
  assert.ok(step.includes('Private diagnostics withheld'));
  assert.doesNotMatch(step, /cat "\$tap_log"|not ok [0-9]+ - /);
});

test('PR #19 validation includes full Node and Python audit suites with redacted failures', () => {
  const node = workflowStep('Run private Developer Tools PR #19 Node checks');
  const pythonSetup = workflowStep('Set up the PR #19 Python audit runtime');
  const python = workflowStep('Run private Developer Tools PR #19 Python audit tests');
  assert.ok(node);
  assert.ok(pythonSetup);
  assert.ok(python);
  assert.ok(node.includes("node --test --test-reporter=tap"));
  assert.ok(node.includes('complete test suite passed'));
  assert.ok(pythonSetup.includes('python-version-file: developer-tools-pr19/.python-version'));
  assert.ok(python.includes("python3 -m unittest discover -s test -p 'test_*.py' -v"));
  assert.ok(python.includes('test case ordinal(s)'));
  assert.ok(python.includes('traceback line number(s)'));
  assert.ok(python.includes('Names, paths and diagnostics withheld'));
  assert.doesNotMatch(python, /cat "\\$python_log"|traceback.*print/);
});

test('PR #19 security-policy validation reports only safe case ids and line numbers', () => {
  const step = workflowStep('Run private Developer Tools PR #19 Node checks');
  assert.ok(step);
  assert.ok(step.includes('security-policy test case id(s)'));
  assert.ok(step.includes('security-policy assertion line number(s)'));
  assert.ok(step.includes('Private diagnostics withheld'));
  assert.doesNotMatch(step, /cat "\$tap_log"|not ok [0-9]+ - /);
});

test('PR #19 Node validation scans all test files before failing the isolated check', () => {
  const step = workflowStep('Run private Developer Tools PR #19 Node checks');
  assert.ok(step);
  assert.ok(step.includes('failed_buckets=0'));
  assert.ok(step.includes("find test -type f -name '*.test.mjs' -print | LC_ALL=C sort"));
  assert.ok(step.includes('for index in "${!test_files[@]}"'));
  assert.ok(step.includes('node --test --test-reporter=tap "${test_files[$index]}"'));
  assert.ok(step.includes('node --test --test-reporter=tap > "$tap_log"'));
  assert.ok(step.includes('failed_buckets=$((failed_buckets + 1))'));
  assert.ok(step.includes('if (( failed_buckets > 0 )); then'));
  assert.ok(step.includes('isolated Node checks found'));
  assert.ok(step.includes('toolchain-audit assertion line number(s)'));
  assert.ok(step.includes('security-policy assertion line number(s)'));
  assert.ok(step.includes('Private diagnostics withheld'));
});


test('PR #19 workflow-policy validation reports only safe case ids and line numbers', () => {
  const step = workflowStep('Run private Developer Tools PR #19 Node checks');
  assert.ok(step);
  assert.ok(step.includes('workflow-policy test case id(s)'));
  assert.ok(step.includes('workflow-policy assertion line number(s)'));
  assert.ok(step.includes('Private diagnostics withheld'));
  assert.doesNotMatch(step, /cat "\\$tap_log"|not ok [0-9]+ - /);
});

test('PR #19 Python audit failure reporting is line-only and redacted', () => {
  const python = workflowStep('Run private Developer Tools PR #19 Python audit tests');
  assert.ok(python);
  assert.ok(python.includes("python3 -m unittest discover -s test -p 'test_*.py' -v"));
  assert.ok(python.includes('test case ordinal(s)'));
  assert.ok(python.includes('traceback line number(s)'));
  assert.ok(python.includes('Names, paths and diagnostics withheld'));
  assert.doesNotMatch(python, /cat "\\$python_log"|print\(.*python_log/);
});

test('Project #4 feature-branch validation does not clone an unrelated native Engine submodule', () => {
  const token = workflowStep('Create short-lived validation read token');
  assert.ok(token);
  assert.ok(token.includes('Brightdesk-AI'));
  assert.ok(token.includes('Brightdesk-Developer-Tools'));
  assert.doesNotMatch(token, /Brightdesk-Engine/);
  assert.equal(workflowStep('Check out private Engine PR #17'), null);
  assert.equal(workflowStep('Install pinned Rust 1.100.1 for Engine PR #17'), null);
  assert.equal(workflowStep('Run private Engine PR #17 Linux native validation'), null);
});

test('branch validation pushes supersede stale runs without canceling protected board monitoring', () => {
  assert.ok(workflow.includes("group: brightdesk-project4-${{ github.ref == 'refs/heads/automation/project4-public-runner' && 'validation' || 'protected-monitor' }}"));
  assert.ok(workflow.includes("cancel-in-progress: ${{ github.ref == 'refs/heads/automation/project4-public-runner' && github.event_name == 'push' }}"));
});
test('PR #21 validation is pinned to the updated read-only issue-triage revision', () => {
  const checkout = workflowStep('Check out private Developer Tools PR #21');
  const revision = workflowStep('Verify private Developer Tools PR #21 exact revision');
  const runtime = workflowStep('Set up the PR #21 pinned Node.js runtime');
  const checks = workflowStep('Run private Developer Tools PR #21 checks');
  assert.ok(checkout);
  assert.ok(revision);
  assert.ok(runtime);
  assert.ok(checks);
  assert.ok(checkout.includes('ref: 26f70ef1c71fec0ca9a7271520445d3b1a7a279d'));
  assert.ok(revision.includes('expected_sha="26f70ef1c71fec0ca9a7271520445d3b1a7a279d"'));
  assert.ok(runtime.includes('node-version-file: developer-tools-pr21/.nvmrc'));
  assert.ok(checks.includes('npm run check:node'));
  assert.ok(checks.includes('npm run check'));
  assert.ok(checks.includes('node --test --test-reporter=tap'));
  assert.doesNotMatch(checks, /BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});

test('branch validation checks private AI monitor, README freshness and Node suites without board credentials', () => {
  const checkout = workflowStep('Check out the private monitor source for branch validation');
  const readme = workflowStep('Verify private Brightdesk-AI README freshness');
  const tests = workflowStep('Run focused monitor tests without publishing private diagnostics');
  const fullSuite = workflowStep('Run full Brightdesk-AI Node test suite with redacted diagnostics');
  assert.ok(checkout);
  assert.ok(readme);
  assert.ok(tests);
  assert.ok(fullSuite);
  assert.ok(checkout.includes('repository: conz20/Brightdesk-AI'));
  assert.ok(checkout.includes('ref: 4602c521e189d0559f7c4df2f694f8751fb845a9'));
  assert.ok(checkout.includes('fetch-depth: 0'));
  assert.ok(checkout.includes('persist-credentials: false'));
  assert.ok(readme.includes('git merge-base origin/main HEAD'));
  assert.ok(readme.includes('git diff --name-only'));
  assert.ok(readme.includes('README.md'));
  assert.ok(readme.includes('Private file names and diagnostics withheld'));
  assert.doesNotMatch(readme, /printf .*changed_files|echo .*changed_files/);
  const revisions = workflowStep('Report exact private PR heads validated');
  assert.ok(revisions);
  assert.ok(revisions.includes('expected_ai_sha="4602c521e189d0559f7c4df2f694f8751fb845a9"'));
  assert.ok(revisions.includes('[[ "$ai_sha" == "$expected_ai_sha" ]]'));
  assert.ok(tests.includes('node --test --test-reporter=tap test/project-board-monitor.test.mjs'));
  assert.ok(tests.includes('test case ordinal(s)'));
  assert.ok(tests.includes('assertion line(s)'));
  assert.ok(tests.includes('Private names and diagnostics withheld'));
  assert.doesNotMatch(tests, /cat "\$test_output"|cat "\$test_log"/);
  assert.ok(fullSuite.includes('node --test --test-reporter=tap'));
  assert.doesNotMatch(tests + fullSuite + readme, /BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});

test('Project #4 workflow ends after exactly one protected main-branch monitor step', () => {
  const monitorName = '- name: Run the Project #4 monitor on the protected main branch';
  assert.equal(workflow.split(monitorName).length - 1, 1);
  const runLine = '        run: node scripts/project-board-monitor.mjs';
  const runIndex = workflow.lastIndexOf(runLine);
  assert.notEqual(runIndex, -1);
  assert.equal(workflow.slice(runIndex + runLine.length).trim(), '');
});

test('push and branch validation remain dry-run while protected-main schedule and source dispatch reconcile the board', () => {
  assert.ok(workflow.includes('cron: "*/10 * * * *"'));
  assert.ok(workflow.includes('timezone: "Australia/Sydney"'));
  const monitor = workflowStep('Run the Project #4 monitor on the protected main branch');
  assert.ok(monitor);
  assert.ok(monitor.includes("github.event_name == 'push'"));
  assert.ok(monitor.includes("github.ref != 'refs/heads/main'"));
  assert.ok(monitor.includes("inputs.apply != true"));
  const dryRunLine = monitor.split("\n").find(line => line.includes("PROJECT4_DRY_RUN:"));
  assert.ok(dryRunLine);
  assert.equal(dryRunLine.includes("repository_dispatch"), false);
  assert.ok(workflow.includes("repository_dispatch:"));
  assert.equal(workflow.includes('issue_comment:'), false);
  assert.equal(workflow.includes('actions: write'), false);
});

test('Brightdesk-AI PR #28 validation uses the exact revision and skips unnecessary npm installation', () => {
  const checkout = workflowStep('Check out private Brightdesk-AI autonomy PR #28');
  const revision = workflowStep('Verify private Brightdesk-AI PR #28 exact revision');
  const checks = workflowStep('Verify Brightdesk-AI PR #28 task provenance integration');
  assert.ok(checkout);
  assert.ok(revision);
  assert.ok(checks);
  assert.ok(checkout.includes('ref: 40b2b791b8762c47502f369ab8aff9c642674a77'));
  assert.ok(revision.includes('expected_sha="40b2b791b8762c47502f369ab8aff9c642674a77"'));
  assert.ok(checks.includes('Object.keys(manifest.dependencies ?? {}).length'));
  assert.ok(checks.includes('Object.keys(manifest.devDependencies ?? {}).length'));
  assert.ok(checks.includes('Object.keys(manifest.optionalDependencies ?? {}).length'));
  assert.ok(checks.includes('a reviewed lockfile is required before installation'));
  assert.ok(checks.includes('node-version: "24.22.2"') === false);
  assert.ok(checks.includes('v24.22.2'));
  assert.ok(checks.includes('node --test --test-reporter=tap'));
  assert.doesNotMatch(checks, /npm ci|npm install|BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});


test('Brightdesk-AI PR #28 validation skips installs without dependencies and reports only redacted TAP failure metadata', () => {
  const step = workflowStep('Verify Brightdesk-AI PR #28 task provenance integration');
  assert.ok(step);
  assert.ok(step.includes('Object.keys(manifest.dependencies'));
  assert.ok(step.includes('node --test --test-reporter=tap'));
  assert.ok(step.includes('isolated tests found'));
  assert.ok(step.includes('case id(s)'));
  assert.ok(step.includes('assertion line(s)'));
  assert.ok(step.includes('Private test names, paths and diagnostics withheld.'));
  assert.doesNotMatch(step, /\bnpm ci\b/);
  assert.doesNotMatch(step, /cat "\$ai_log"|tee "\$ai_log"/);
  assert.doesNotMatch(step, /BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});

test('Brightdesk-AI PR #45 validation runs its full Node suite on the pinned runtime with redacted diagnostics', () => {
  const runtime = workflowStep('Set up Brightdesk-AI Node.js 24.22.2 for full tests');
  const suite = workflowStep('Run full Brightdesk-AI Node test suite with redacted diagnostics');
  assert.ok(runtime);
  assert.ok(suite);
  assert.ok(runtime.includes('node-version: "24.22.2"'));
  assert.ok(suite.includes("mapfile -t test_files"));
  assert.ok(suite.includes("node --test --test-reporter=tap"));
  assert.ok(suite.includes("full Node test suite passed"));
  assert.ok(suite.includes("Private test names, paths and diagnostics withheld."));
  assert.doesNotMatch(suite, /npm ci|npm install|BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
  assert.doesNotMatch(suite, /cat "\\$full_log"|tee "\\$full_log"/);
});

test('protected-main monitor receives only its own repository Actions read token for the previous-sweep baseline', () => {
  const permissions = workflow.slice(workflow.indexOf('  monitor:'), workflow.indexOf('    steps:'));
  assert.ok(permissions.includes('contents: read'));
  assert.ok(permissions.includes('actions: read'));
  assert.doesNotMatch(permissions, /actions:\s*write/);
  const monitor = workflowStep('Run the Project #4 monitor on the protected main branch');
  assert.ok(monitor.includes('GITHUB_TOKEN: ${{ github.token }}'));
  assert.doesNotMatch(workflowStep('Run focused monitor tests without publishing private diagnostics'), /GITHUB_TOKEN/);
});

test('protected-main portfolio token uses minimal read-only repository and check-rollup permissions', () => {
  const step = workflowStep('Create short-lived portfolio read token for main monitoring');
  assert.ok(step);
  assert.ok(step.includes('permission-contents: read'));
  assert.ok(step.includes('permission-issues: read'));
  assert.ok(step.includes('permission-pull-requests: read'));
  assert.ok(step.includes('permission-checks: read'));
  assert.ok(step.includes('permission-statuses: read'));
  assert.doesNotMatch(step, /permission-(?:contents|issues|pull-requests|checks|statuses): write/);
  assert.doesNotMatch(step, /permission-projects:/);
});

test("protected-main workflow edits launch read-only validation while schedule/manual apply remain isolated", () => {
  const pushStart = workflow.indexOf("  push:");
  const dispatchStart = workflow.indexOf("  workflow_dispatch:", pushStart);
  assert.notEqual(pushStart, -1, "push trigger exists");
  assert.notEqual(dispatchStart, -1, "workflow dispatch trigger exists");
  const push = workflow.slice(pushStart, dispatchStart);
  assert.ok(push.includes("automation/project4-public-runner"));
  assert.ok(push.includes("- main"));
  assert.ok(push.includes("paths:"));
  assert.ok(push.includes(".github/workflows/brightdesk-project4-monitor.yml"));
  assert.ok(workflow.includes("github.ref == 'refs/heads/main' && (github.event_name == 'push'"));
  assert.ok(workflow.includes("github.event_name == 'repository_dispatch' && github.actor == 'conz20'"));
  assert.ok(workflow.includes("PROJECT4_DRY_RUN: \${{ github.ref != 'refs/heads/main' || github.event_name == 'push' || (github.event_name == 'workflow_dispatch' && inputs.apply != true) }}"));
  assert.ok(workflow.includes("inputs.apply != true"));
  assert.ok(workflow.includes("cancel-in-progress: \${{ github.ref == 'refs/heads/automation/project4-public-runner' && github.event_name == 'push' }}"));
  assert.equal(workflow.includes("issue_comment:"), false);
  assert.equal(workflow.includes("actions: write"), false);
});
