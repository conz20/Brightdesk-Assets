import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const workflow = fs.readFileSync(
  new URL('../.github/workflows/brightdesk-project4-monitor.yml', import.meta.url),
  'utf8'
);

test('Project #4 workflow runs only from main and manual dispatch is owner-only', () => {
  assert.match(
    workflow,
    /if:\s*github\.ref\s*==\s*'refs\/heads\/main'\s*&&\s*\(\s*github\.event_name\s*==\s*'schedule'\s*\|\|\s*github\.actor\s*==\s*'conz20'\s*\)/
  );
});

test('scheduled and manual Project #4 runs remain dry-run unless separately enabled', () => {
  assert.match(workflow, /default:\s*false/);
  assert.match(workflow, /vars\.PROJECT4_ENABLE_DAILY_WRITES\s*!=\s*'true'/);
  assert.match(workflow, /inputs\.apply\s*!=\s*true/);
  assert.match(workflow, /PROJECT4_SAFE_PUBLIC_LOGS:\s*["']true["']/);
});
