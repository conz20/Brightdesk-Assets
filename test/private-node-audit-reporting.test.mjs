import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('reports private npm audit results using aggregate-only output and removes the raw report', async () => {
  const workflow = await readFile(
    new URL('../.github/workflows/brightdesk-toolchain-pr-heads.yml', import.meta.url),
    'utf8'
  );
  const start = workflow.indexOf('audit_log="$RUNNER_TEMP/brightdesk-npm-audit.json"');
  assert.notEqual(start, -1, 'audit must write its JSON report to a runner-temporary file');
  const end = workflow.indexOf('if [[ "$audit_status" -ne 0 ]]', start);
  assert.notEqual(end, -1, 'audit exit status must be handled after reporting');
  const block = workflow.slice(start, end);

  assert.match(block, /npm audit --json --audit-level=high\s+>\s*"\$audit_log"\s+2>\/dev\/null/);
  assert.match(block, /summarize-private-npm-audit\.mjs/);
  assert.match(block, /"\$audit_log"\s+"\$audit_status"/);
  assert.match(block, /rm -f "\$audit_log"/);
  assert.match(block, /trap .*rm -f "\$audit_log"/);
  assert.doesNotMatch(block, /cat\s+"\$audit_log"|tee\s+.*audit|npm audit --audit-level=high\s*$/);
});
