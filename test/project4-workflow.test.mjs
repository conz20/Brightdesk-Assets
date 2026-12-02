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
test('Project #4 workflow permits owner-only validation pushes and main-only scheduled/manual runs', () => {
  assert.match(
    workflow,
    /if:\s*\(github\.event_name\s*==\s*'push'.*github\.ref\s*==\s*'refs\/heads\/automation\/project4-public-runner'.*github\.actor\s*==\s*'conz20'\)\s*\|\|\s*\(github\.ref\s*==\s*'refs\/heads\/main'.*github\.event_name\s*==\s*'schedule'.*github\.event_name\s*==\s*'workflow_dispatch'.*github\.actor\s*==\s*'conz20'\)/
  );
  assert.match(workflow, /push:\s*\n\s+branches:\s*\n\s+-\s+automation\/project4-public-runner/);
  assert.doesNotMatch(workflow, /^\s*(?:pull_request|pull_request_target):/m);
});

test('scheduled and manual Project #4 runs remain dry-run unless separately enabled', () => {
  assert.match(workflow, /default:\s*false/);
  assert.match(workflow, /vars\.PROJECT4_ENABLE_DAILY_WRITES\s*!=\s*'true'/);
  assert.match(workflow, /inputs\.apply\s*!=\s*true/);
  assert.match(workflow, /PROJECT4_SAFE_PUBLIC_LOGS:\s*["']true["']/);
});

test('validation pushes use a contents-read-only token scoped to the two private test repositories', () => {
  const step = workflowStep('Create short-lived AI-only read token for branch validation');
  assert.ok(step, 'validation token step exists');
  assert.ok(step.includes("if: github.event_name == 'push'"));
  assert.ok(step.includes('repositories: |'));
  assert.ok(step.includes('Brightdesk-AI'));
  assert.ok(step.includes('Brightdesk-Developer-Tools'));
  assert.ok(step.includes('permission-contents: read'));
  assert.equal(step.includes('permission-issues:'), false);
  assert.equal(step.includes('permission-pull-requests:'), false);
});
test('portfolio read token is created only for main-branch monitoring', () => {
  const step = workflow.match(/- name: Create short-lived portfolio read token for main monitoring[\s\S]*?(?=\n      - name:|$)/)?.[0];
  assert.ok(step, 'main monitor token step exists');
  assert.match(step, /if: github\.ref == 'refs\/heads\/main'/);
  assert.match(step, /permission-contents:\s*read/);
  assert.match(step, /permission-issues:\s*read/);
  assert.match(step, /permission-pull-requests:\s*read/);
});

test('branch validation tests receive no Project board or portfolio token', () => {
  const step = workflow.match(/- name: Run focused monitor tests without publishing private diagnostics[\s\S]*?(?=\n      - name:|$)/)?.[0];
  assert.ok(step, 'focused test step exists');
  assert.match(step, /node --test --test-reporter=tap/);
  assert.match(step, /test_output=/);
  assert.doesNotMatch(step, /BRIGHTDESK_PROJECT_TOKEN|BRIGHTDESK_ECOSYSTEM_READ/);
});

test('the write-capable Project token is available only to the main-branch monitor step', () => {
  const step = workflow.match(/- name: Run the Project #4 monitor on the protected main branch[\s\S]*?(?=\n      - name:|$)/)?.[0];
  assert.ok(step, 'main monitor step exists');
  assert.match(step, /if: github\.ref == 'refs\/heads\/main'/);
  assert.match(step, /BRIGHTDESK_PROJECT_TOKEN:/);
  assert.match(step, /PROJECT4_SAFE_PUBLIC_LOGS:\s*["']true["']/);
});

test('public test logs reveal only test counts, never private TAP details', () => test('validation token is limited to AI and Developer Tools Contents reads', () => {
  const step = workflowStep('Create short-lived AI-only read token for branch validation');
  assert.ok(step);
  for (const repository of ['Brightdesk-AI', 'Brightdesk-Developer-Tools']) assert.ok(step.includes(repository));
  assert.ok(step.includes('permission-contents: read'));
  assert.equal(step.includes('permission-issues:'), false);
  assert.equal(step.includes('permission-pull-requests:'), false);
});

test('private Developer Tools PR #18 and #19 are checked out with credentials disabled', () => {
  const pr18 = workflowStep('Check out private Developer Tools PR #18');
  const pr19 = workflowStep('Check out private Developer Tools PR #19');
  assert.ok(pr18);
  assert.ok(pr19);
  assert.ok(pr18.includes('ref: refs/pull/18/head'));
  assert.ok(pr19.includes('ref: refs/pull/19/head'));
  assert.ok(pr18.includes('persist-credentials: false'));
  assert.ok(pr19.includes('persist-credentials: false'));
});

test('private Developer Tools checks keep raw diagnostics off the public runner logs', () => {
  for (const name of ['Run private Developer Tools PR #18 checks', 'Run private Developer Tools PR #19 checks']) {
    const step = workflowStep(name);
    assert.ok(step, name);
    assert.ok(step.includes('node --test --test-reporter=tap'));
    assert.ok(step.includes('Private diagnostics withheld from public logs'));
  }
});
