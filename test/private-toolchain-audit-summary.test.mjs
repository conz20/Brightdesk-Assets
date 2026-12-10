import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeAudit } from '../scripts/summarize-private-toolchain-audit.mjs';

const names = [
  'conz20/Brightdesk-AI',
  'conz20/Brightdesk-Archives',
  'conz20/Brightdesk-Assets',
  'conz20/Brightdesk-Common-Actions',
  'conz20/Brightdesk-Common-Libs',
  'conz20/Brightdesk-Database',
  'conz20/Brightdesk-Decks',
  'conz20/Brightdesk-Design-System',
  'conz20/Brightdesk-Developer-Tools',
  'conz20/Brightdesk-Engine',
  'conz20/Brightdesk-Extensions',
  'conz20/Brightdesk-Fonts',
  'conz20/Brightdesk-Forms',
  'conz20/Brightdesk-Lists',
  'conz20/Brightdesk-Localization',
  'conz20/Brightdesk-Notes',
  'conz20/Brightdesk-Pages',
  'conz20/Brightdesk-Planner',
  'conz20/Brightdesk-Printing',
  'conz20/Brightdesk-Release-Tools',
  'conz20/Brightdesk-Resource-Delivery',
  'conz20/Brightdesk-Services',
  'conz20/Brightdesk-Sheets',
  'conz20/Brightdesk-suite',
  'conz20/Brightdesk-To-Do',
  'conz20/Brightdesk-Type-Preview',
  'conz20/Brightdesk-Voice',
  'conz20/Brightdesk-Wiki',
  'conz20/Brightdesk-Workspace'
];

function makeReport(overrides = {}) {
  const repositories = names.map((repository, index) => ({
    repository,
    status: index === 0 ? 'mismatch' : 'consistent',
    checkCount: 2,
    mismatchCount: index === 0 ? 1 : 0,
    unknownCount: 0,
    checks: index === 0 ? [{ id: 'node-engine', expected: '26.14.0', actual: '24.22.2', path: 'package.json' }] : []
  }));
  return {
    schemaVersion: 1,
    owner: 'conz20',
    branch: 'main',
    complete: false,
    summary: {
      repositoriesExpected: 29,
      repositoriesChecked: 29,
      repositoriesUnavailable: 0,
      repositoriesWithMismatches: 1,
      repositoriesIncomplete: 0,
      repositoriesNotApplicable: 1,
      checksPassed: 56,
      checksMismatched: 1,
      checksUnknown: 0
    },
    repositories,
    ...overrides
  };
}

test('summarizes exact 29-repository audit without exposing paths or version values', () => {
  const output = summarizeAudit(makeReport(), 1);
  assert.match(output, /Repositories: 29\/29 read successfully/);
  assert.match(output, /conz20\/Brightdesk-AI: mismatch/);
  assert.match(output, /Check types: node-engine/);
  assert.doesNotMatch(output, /package\.json|24\.22\.2|26\.14\.0/);
});

test('shows only allowlisted warning categories for unavailable repositories', () => {
  const report = makeReport();
  report.complete = false;
  report.summary.repositoriesChecked = 28;
  report.summary.repositoriesUnavailable = 1;
  report.summary.repositoriesWithMismatches = 0;
  report.summary.checksMismatched = 0;
  report.repositories[0] = {
    repository: names[0],
    status: 'unavailable',
    checkCount: 0,
    mismatchCount: 0,
    unknownCount: 0,
    checks: [],
    warnings: ['http-404', 'private/path/package.json', 'raw token-like diagnostic']
  };
  const output = summarizeAudit(report, 1);
  assert.match(output, /Availability categories: http-404/);
  assert.equal(output.includes('/private/path'), false);
  assert.equal(output.includes('package.json'), false);
  assert.equal(output.includes('raw token-like diagnostic'), false);
});

test('rejects a duplicated or missing repository', () => {
  const duplicate = makeReport();
  duplicate.repositories[1].repository = duplicate.repositories[0].repository;
  assert.throws(() => summarizeAudit(duplicate, 1), /invalid repository result/);
  const missing = makeReport();
  missing.repositories.pop();
  assert.throws(() => summarizeAudit(missing, 1), /invalid portfolio report/);
});

test('rejects an incorrect owner or branch', () => {
  assert.throws(() => summarizeAudit(makeReport({ owner: 'someone-else' }), 1), /invalid portfolio report/);
  assert.throws(() => summarizeAudit(makeReport({ branch: 'feature' }), 1), /invalid portfolio report/);
});

test('rejects inconsistent summary counts', () => {
  const report = makeReport();
  report.summary.repositoriesChecked = 28;
  assert.throws(() => summarizeAudit(report, 1), /summary is inconsistent/);
});

test('requires CLI exit status to agree with completion flag', () => {
  assert.throws(() => summarizeAudit(makeReport(), 0), /does not match/);
  assert.throws(() => summarizeAudit(makeReport({ complete: true }), 1), /does not match/);
  assert.doesNotThrow(() => summarizeAudit(makeReport({ complete: true }), 0));
});


test('names consistent and not-applicable repositories and isolates unknown check types', () => {
  const report = makeReport();
  report.repositories[0].checks.push({
    id: 'c-cpp-compiler',
    status: 'unknown',
    expected: 'private expected value',
    actual: 'private actual value',
    path: 'private/path'
  });
  report.repositories[0].unknownCount = 1;
  report.repositories[1].status = 'not-applicable';
  report.repositories[1].checkCount = 0;
  report.summary.repositoriesNotApplicable = 1;
  report.summary.checksUnknown = 1;

  const output = summarizeAudit(report, 1);
  assert.match(output, /conz20\/Brightdesk-Assets: consistent/);
  assert.match(output, /conz20\/Brightdesk-Archives: not-applicable/);
  assert.match(output, /Unknown check types: c-cpp-compiler/);
  assert.doesNotMatch(output, /private expected value|private actual value|private\/path/);
});
