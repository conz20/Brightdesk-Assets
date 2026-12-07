import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeHistoryRead } from '../scripts/summarize-private-history-read.mjs';

const HEAD = '7c999818212267e3c1872d9ba4e3a377aab715a5';

function validReport() {
  return {
    complete: true,
    checked: 3,
    items: [
      {
        repository: 'conz20/Brightdesk-Developer-Tools',
        pullRequestNumber: 19,
        pullRequestUrl: 'https://github.com/conz20/Brightdesk-Developer-Tools/pull/19',
        historyStatus: 'loaded',
        snapshotCount: 2,
        latest: {
          headSha: HEAD,
          status: 'draft',
          observedAt: '2026-12-07T08:56:08.295Z',
          checks: { total: 4, passed: 0, pending: 0, blocked: 4 },
          reviews: { currentApprovals: 0, staleApprovals: 0, currentChangesRequested: 0, currentComments: 0 },
          unresolvedConversations: 0,
          unresolvedHighSeverityFindings: 0
        }
      },
      {
        repository: 'conz20/Brightdesk-Developer-Tools',
        pullRequestNumber: 18,
        pullRequestUrl: 'https://github.com/conz20/Brightdesk-Developer-Tools/pull/18',
        historyStatus: 'loaded',
        snapshotCount: 1,
        latest: { headSha: '5e9cd85a1ee7c7256d21d97fdb1e4fc2ed745686', status: 'draft' }
      },
      {
        repository: 'conz20/Brightdesk-Printing',
        pullRequestNumber: 6,
        pullRequestUrl: 'https://github.com/conz20/Brightdesk-Printing/pull/6',
        historyStatus: 'not-recorded',
        snapshotCount: 0,
        latest: null
      }
    ]
  };
}

test('summarizes a complete authenticated history read and confirms current PR 19 head', () => {
  const result = summarizeHistoryRead(validReport(), HEAD);
  assert.deepEqual(result, {
    complete: true,
    checked: 3,
    loaded: 2,
    notRecorded: 1,
    unavailable: 0,
    rateLimited: 0,
    pr19: {
      historyStatus: 'loaded',
      headSha: HEAD,
      status: 'draft',
      snapshotCount: 2
    }
  });
});

test('rejects incomplete or stale history reads', () => {
  const incomplete = validReport();
  incomplete.complete = false;
  assert.throws(() => summarizeHistoryRead(incomplete, HEAD), /incomplete or invalid/);

  const stale = validReport();
  stale.items[0].latest.headSha = 'e767a05f1992bce3726a67324e2e1bb9cd046e29';
  assert.throws(() => summarizeHistoryRead(stale, HEAD), /does not match/);
});

test('rejects PR text, diffs, logs and credentials in history output', () => {
  const report = validReport();
  report.items[0].body = 'private PR body';
  assert.throws(() => summarizeHistoryRead(report, HEAD), /prohibited/);

  const withToken = validReport();
  withToken.items[0].latest.token = 'not a real token';
  assert.throws(() => summarizeHistoryRead(withToken, HEAD), /prohibited/);
});
