import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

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

test('Project #4 workflow permits owner-only validation pushes/manual dispatch and main-only board monitoring', () => {
  const expectedJobGuard = "if: (github.ref == 'refs/heads/automation/project4-public-runner' && (github.event_name == 'push' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20'))) || (github.ref == 'refs/heads/main' && (github.event_name == 'schedule' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20')))";
  assert.ok(workflow.includes(expectedJobGuard));
  assert.match(workflow, /push:\s*\n\s+branches:\s*\n\s+-\s+automation\/project4-public-runner/);
  assert.doesNotMatch(workflow, /^\s*(?:pull_request|pull_request_target):/m);
});

test('manual feature-branch validation is owner-only, read-only, and has no Project token path', () => {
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

test('daily scheduling is withheld and manual Project #4 runs default to dry-run', () => {
  assert.match(workflow, /default:\s*false/);
  assert.match(workflow, /PROJECT4_DRY_RUN:\s*\$\{\{\s*github\.event_name\s*==\s*'schedule'\s*\|\|\s*inputs\.apply\s*!=\s*true\s*\}\}/);
  assert.doesNotMatch(workflow, /^\s*schedule:/m);
  assert.doesNotMatch(workflow, /PROJECT4_ENABLE_DAILY_WRITES/);
  assert.match(workflow, /PROJECT4_SAFE_PUBLIC_LOGS:\s*["']true["']/);
});

test('validation push token is Contents-read-only and limited to the approved private test repositories', () => {
  const step = workflowStep('Create short-lived validation read token');
  assert.ok(step);
  assert.ok(step.includes("if: github.ref == 'refs/heads/automation/project4-public-runner'"));
  assert.ok(step.includes("github.event_name == 'push'"));
  assert.ok(step.includes("github.event_name == 'workflow_dispatch' && github.actor == 'conz20'"));
  assert.ok(step.includes('Brightdesk-AI'));
  assert.ok(step.includes('Brightdesk-Developer-Tools'));
  assert.ok(step.includes('Brightdesk-Release-Tools'));
  assert.ok(step.includes('Brightdesk-Type-Preview'));
  assert.doesNotMatch(step, /Brightdesk-Engine/);
  assert.ok(step.includes('permission-contents: read'));
  assert.equal(step.includes('permission-issues:'), false);
  assert.equal(step.includes('permission-pull-requests:'), false);
});

test('portfolio read token is reserved for protected main monitoring', () => {
  const step = workflowStep('Create short-lived portfolio read token for main monitoring');
  assert.ok(step);
  assert.ok(step.includes("if: github.ref == 'refs/heads/main'"));
  assert.ok(step.includes('permission-contents: read'));
  assert.ok(step.includes('permission-issues: read'));
  assert.ok(step.includes('permission-pull-requests: read'));
  assert.doesNotMatch(step, /permission-(?:contents|issues|pull-requests): write/);
});

test('Project #4 branch validation checks monitor, PR #39 Rust source and both Developer Tools PRs', () => {
  const ai = workflowStep('Check out the private monitor source for branch validation');
  const rustAi = workflowStep('Check out exact Brightdesk-AI PR #39 Rust source');
  const pr18 = workflowStep('Check out private Developer Tools PR #18');
  const pr19 = workflowStep('Check out private Developer Tools PR #19');
  const releaseTools = workflowStep('Check out Release Tools PR #10');
  const typePreview = workflowStep('Check out Type Preview PR #11');
  assert.ok(ai);
  assert.ok(releaseTools);
  assert.ok(typePreview);
  assert.ok(releaseTools.includes('repository: conz20/Brightdesk-Release-Tools'));
  assert.ok(releaseTools.includes('ref: 39e64f9f9c104b7a788240adb01f7d315f137c12'));
  assert.ok(releaseTools.includes('path: release-tools-pr10'));
  assert.ok(releaseTools.includes('persist-credentials: false'));
  assert.ok(typePreview.includes('repository: conz20/Brightdesk-Type-Preview'));
  assert.ok(typePreview.includes('ref: e008e865ef33099105290ba72d9cecb16fe8727e'));
  assert.ok(typePreview.includes('path: type-preview-pr11'));
  assert.ok(typePreview.includes('persist-credentials: false'));
  assert.ok(rustAi);
  assert.ok(rustAi.includes('repository: conz20/Brightdesk-AI'));
  assert.ok(rustAi.includes('ref: 4baf1d0543691b2018e7c197ee1662a353a996c0'));
  assert.ok(rustAi.includes('path: brightdesk-ai-pr39-rust'));
  assert.ok(rustAi.includes('persist-credentials: false'));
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

test('Project #4 monitor and write-capable token are restricted to protected main and its pinned Node runtime', () => {
  const runtime = workflowStep('Set up Brightdesk-AI Node.js 26.14.0 for monitor validation');
  const step = workflowStep('Run the Project #4 monitor on the protected main branch');
  assert.ok(runtime);
  assert.ok(step);
  assert.ok(runtime.includes('node-version: "26.14.0"'));
  assert.ok(runtime.includes("if: github.ref == 'refs/heads/automation/project4-public-runner' && (github.event_name == 'push' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20'))"));
  const mainRuntime = workflowStep('Set up Brightdesk-AI main Node.js 24.22.2 for monitor execution');
  assert.ok(mainRuntime);
  assert.ok(mainRuntime.includes('node-version: "24.22.2"'));
  assert.ok(mainRuntime.includes("if: github.ref == 'refs/heads/main'"));
  assert.ok(workflow.indexOf(runtime) < workflow.indexOf(step));
  assert.ok(step.includes("if: github.ref == 'refs/heads/main'"));
  assert.ok(step.includes('BRIGHTDESK_PROJECT_TOKEN:'));
  assert.ok(step.includes("PROJECT4_DRY_RUN: ${{ github.event_name == 'schedule' || inputs.apply != true }}"));
  assert.doesNotMatch(step, /PROJECT4_ENABLE_DAILY_WRITES/);
  assert.ok(step.includes('PROJECT4_SAFE_PUBLIC_LOGS: "true"'));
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

test('reports exact source commit ids only after the four private validation checkouts', () => {
  const step = workflowStep('Report exact private PR heads validated');
  assert.ok(step);
  assert.equal(workflowStep('Check out private Engine PR #17'), null);
  for (const checkout of ['brightdesk-ai', 'brightdesk-ai-pr39-rust', 'developer-tools-pr18', 'developer-tools-pr19', 'release-tools-pr10', 'type-preview-pr11']) {
    assert.ok(step.includes('git -C ' + checkout + ' rev-parse HEAD'));
  }
  assert.ok(step.includes('^[a-f0-9]{40}$'));
  assert.ok(step.includes('expected_release_tools_sha="39e64f9f9c104b7a788240adb01f7d315f137c12"'));
  assert.ok(step.includes('expected_type_preview_sha="e008e865ef33099105290ba72d9cecb16fe8727e"'));
  assert.ok(step.includes('[[ "$release_tools_sha" == "$expected_release_tools_sha" ]]'));
  assert.ok(step.includes('[[ "$type_preview_sha" == "$expected_type_preview_sha" ]]'));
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
  assert.match(
    workflow,
    /group:\s*brightdesk-project4-\$\{\{\s*github\.event_name\s*==\s*'push'\s*&&\s*'validation'\s*\|\|\s*'protected-monitor'\s*\}\}/
  );
  assert.match(workflow, /cancel-in-progress:\s*\$\{\{\s*github\.event_name\s*==\s*'push'\s*\}\}/);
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
  assert.ok(checkout.includes('ref: 3fc83dae04e70503899edf3f6c2583a0950b9bba'));
  assert.ok(checkout.includes('fetch-depth: 0'));
  assert.ok(checkout.includes('persist-credentials: false'));
  assert.ok(readme.includes('git merge-base origin/main HEAD'));
  assert.ok(readme.includes('git diff --name-only'));
  assert.ok(readme.includes('README.md'));
  assert.ok(readme.includes('Private file names and diagnostics withheld'));
  assert.doesNotMatch(readme, /printf .*changed_files|echo .*changed_files/);
  const revisions = workflowStep('Report exact private PR heads validated');
  assert.ok(revisions);
  assert.ok(revisions.includes('expected_ai_sha="3fc83dae04e70503899edf3f6c2583a0950b9bba"'));
  assert.ok(revisions.includes('expected_rust_ai_sha="4baf1d0543691b2018e7c197ee1662a353a996c0"'));
  assert.ok(revisions.includes('[[ "$rust_ai_sha" == "$expected_rust_ai_sha" ]]'));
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

test('daily Project #4 schedule remains disabled until the first protected-main dry-run is reviewed', () => {
  assert.doesNotMatch(workflow, /^\s*schedule:/m);
  const monitor = workflowStep('Run the Project #4 monitor on the protected main branch');
  assert.ok(monitor);
  assert.ok(monitor.includes("PROJECT4_DRY_RUN: ${{ github.event_name == 'schedule' || inputs.apply != true }}"));
  assert.ok(monitor.includes("github.event_name != 'schedule' && inputs.apply != true") === false);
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

test('Brightdesk-AI PR #39 validation runs its full Node suite on Node.js 26.14.0 with redacted diagnostics', () => {
  const runtime = workflowStep('Set up Brightdesk-AI Node.js 26.14.0 for full tests');
  const suite = workflowStep('Run full Brightdesk-AI Node test suite with redacted diagnostics');
  assert.ok(runtime);
  assert.ok(suite);
  assert.ok(runtime.includes('node-version: "26.14.0"'));
  assert.ok(suite.includes("mapfile -t test_files"));
  assert.ok(suite.includes("node --test --test-reporter=tap"));
  assert.ok(suite.includes("full Node test suite passed"));
  assert.ok(suite.includes("Private test names, paths and diagnostics withheld."));
  assert.doesNotMatch(suite, /npm ci|npm install|BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
  assert.doesNotMatch(suite, /cat "\\$full_log"|tee "\\$full_log"/);
});

test('protected-main portfolio token uses read-only repository, issue, and pull-request permissions only', () => {
  const step = workflowStep('Create short-lived portfolio read token for main monitoring');
  assert.ok(step);
  assert.ok(step.includes('permission-contents: read'));
  assert.ok(step.includes('permission-issues: read'));
  assert.ok(step.includes('permission-pull-requests: read'));
  assert.doesNotMatch(step, /permission-(checks|commit-statuses|statuses|projects):/);
});


test('Brightdesk-AI PR #39 Rust native engine is validated on GitHub-hosted Linux', () => {
  const validationGuard = "github.ref == 'refs/heads/automation/project4-public-runner' && (github.event_name == 'push' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20'))";
  const step = workflowStep('Validate Brightdesk-AI PR #39 Rust native engine');
  assert.ok(step);
  assert.ok(step.includes(validationGuard));
  assert.ok(step.includes('working-directory: brightdesk-ai-pr39-rust'));
  assert.ok(step.includes('cargo fmt --manifest-path rust/Cargo.toml --all -- --check'));
  assert.ok(step.includes('cargo clippy --manifest-path rust/Cargo.toml --workspace --all-targets --locked -- -D warnings'));
  assert.ok(step.includes('cargo test --manifest-path rust/Cargo.toml --workspace --locked'));
  assert.ok(step.includes('npm run native:build'));
  assert.ok(step.includes('BRIGHTDESK_REQUIRE_NATIVE_ENGINE=1 npm test -- --test-reporter=tap'));
  assert.ok(step.includes('Private compiler diagnostics withheld'));
  assert.ok(step.includes('Private test names and diagnostics withheld'));
  assert.doesNotMatch(step, /BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});


test('Brightdesk-AI PR #39 exact source README freshness is checked before Rust and native builds', () => {
  const step = workflowStep('Verify private Brightdesk-AI PR #39 README freshness');
  const validationGuard = "github.ref == 'refs/heads/automation/project4-public-runner' && (github.event_name == 'push' || (github.event_name == 'workflow_dispatch' && github.actor == 'conz20'))";
  assert.ok(step);
  assert.ok(step.includes(validationGuard));
  assert.ok(step.includes('working-directory: brightdesk-ai-pr39-rust'));
  assert.ok(step.includes('git merge-base origin/main HEAD'));
  assert.ok(step.includes('git diff --name-only'));
  assert.ok(step.includes('non-Markdown changes require a root README update'));
  assert.ok(workflow.indexOf(step) < workflow.indexOf(workflowStep('Validate Brightdesk-AI PR #39 Rust native engine')));
});


test('Release Tools PR #10 is validated on its exact head with Node.js 26.14.0', () => {
  const checkout = workflowStep('Check out Release Tools PR #10');
  const runtime = workflowStep('Set up Release Tools PR #10 Node.js 26.14.0');
  const checks = workflowStep('Run Release Tools PR #10 exact-head checks');
  assert.ok(checkout);
  assert.ok(runtime);
  assert.ok(checks);
  assert.ok(checkout.includes('ref: 39e64f9f9c104b7a788240adb01f7d315f137c12'));
  assert.ok(runtime.includes('node-version: "26.14.0"'));
  assert.ok(checks.includes('npm test -- --test-reporter=tap'));
  assert.ok(checks.includes('release-manifest.schema.json'));
  assert.ok(checks.includes('no third-party package dependencies'));
  assert.doesNotMatch(checks, /npm ci|npm install|BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});

test('Type Preview PR #11 runs Node verification and conditional Linux Fontconfig native acceptance', () => {
  const checkout = workflowStep('Check out Type Preview PR #11');
  const runtime = workflowStep('Set up Type Preview PR #11 Node.js 26.14.0');
  const checks = workflowStep('Run Type Preview PR #11 exact-head checks');
  assert.ok(checkout);
  assert.ok(runtime);
  assert.ok(checks);
  assert.ok(checkout.includes('ref: e008e865ef33099105290ba72d9cecb16fe8727e'));
  assert.ok(runtime.includes('node-version: "26.14.0"'));
  assert.ok(checks.includes('npm run verify'));
  assert.ok(checks.includes('make -C native/linux-font-discovery all'));
  assert.ok(checks.includes('npm run native:test:linux'));
  assert.ok(checks.includes('libfontconfig.so.1'));
  assert.ok(checks.includes('native acceptance skipped'));
  assert.doesNotMatch(checks, /npm ci|npm install|BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});

test('Project #4 validates the latest Fonts PR #6 head without exposing private test diagnostics', () => {
  const checkout = workflowStep('Check out exact Brightdesk Fonts PR #6 head');
  const validation = workflowStep('Verify Brightdesk Fonts exact-head source and package');
  assert.ok(checkout);
  assert.ok(validation);
  assert.ok(checkout.includes('ref: 92f7f0709ad92aeb3afc93f74fdb75117dc81dbb'));
  assert.ok(checkout.includes('path: brightdesk-fonts-pr6'));
  assert.ok(validation.includes('expected_sha="92f7f0709ad92aeb3afc93f74fdb75117dc81dbb"'));
  assert.ok(validation.includes('node --version'));
  assert.ok(validation.includes('run_stage full-test-suite npm test'));
  assert.ok(validation.includes('run_stage release-tests npm run test:release'));
  assert.ok(validation.includes('run_stage pinned-google-microsoft-package-build npm run import:release-0.1.0'));
  assert.ok(validation.includes('run_stage generated-package-verification npm run verify:release-generated'));
  assert.ok(validation.includes('run_stage seed-catalogue-verification npm run verify'));
  assert.doesNotMatch(validation, /grep -E|cat "\$log"|tee .*\.log/);
  assert.ok(validation.includes('failure_category="stage-command-failed"'));
  assert.ok(validation.includes('failure_category="minimum-google-family-count"'));
  assert.ok(validation.includes('failure_category="family-identity-collision"'));
  assert.ok(validation.includes('failure_category="duplicate-font-binary"'));
  assert.ok(validation.includes('failure_category="reserved-font-name-mismatch"'));
  assert.ok(validation.includes('failure_category="license-text-validation"'));
  assert.ok(validation.includes('failure_category="font-details-mismatch"'));
  assert.ok(validation.includes('Private Fonts validation details withheld from public logs.'));
  assert.doesNotMatch(validation, /grep .*\| tail|cat "\$log"/);
});

test('Project #4 pins the latest Brightdesk-AI PR #39 audit revision and emits aggregate-only diagnostics', () => {
  const checkout = workflowStep('Check out exact Brightdesk-AI PR #39 Rust source');
  const revisions = workflowStep('Report exact private PR heads validated');
  const audit = workflowStep('Run the read-only 29-repository ecosystem audit');
  const ecosystemToken = workflowStep('Create short-lived read-only ecosystem audit token');
  assert.ok(checkout);
  assert.ok(revisions);
  assert.ok(audit);
  assert.ok(ecosystemToken);
  assert.ok(checkout.includes('ref: 4baf1d0543691b2018e7c197ee1662a353a996c0'));
  assert.ok(checkout.includes('path: brightdesk-ai-pr39-rust'));
  assert.ok(revisions.includes('expected_rust_ai_sha="4baf1d0543691b2018e7c197ee1662a353a996c0"'));
  assert.ok(revisions.includes('[[ "$rust_ai_sha" == "$expected_rust_ai_sha" ]]'));
  assert.ok(audit.includes('working-directory: brightdesk-ai-pr39-rust'));
  assert.ok(audit.includes('BRIGHTDESK_ECOSYSTEM_READ:'));
  assert.ok(audit.includes("grep '^BRIGHTDESK_AUDIT_SUMMARY {' "));
  assert.ok(audit.includes('safe_summary='));
  assert.ok(audit.includes('"$safe_summary"'));
  assert.doesNotMatch(audit, /cat "\$audit_log"|tee .*audit_log|cat .*brightdesk-audit-report/);
  assert.ok(ecosystemToken.includes('permission-contents: read'));
  assert.doesNotMatch(ecosystemToken, /permission-(issues|pull-requests):/);
  assert.doesNotMatch(ecosystemToken, /permission-(contents|issues|pull-requests): write/);
});
