import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const workflow = fs.readFileSync(
  new URL('../.github/workflows/brightdesk-project4-monitor.yml', import.meta.url),
  'utf8'
);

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
