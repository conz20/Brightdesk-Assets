import fs from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const PRIVATE_FIELDS = new Set([
  'title', 'body', 'comments', 'reviewComments', 'patch', 'diff', 'logs',
  'token', 'accessToken', 'source', 'content'
]);
const HISTORY_STATES = new Set(['loaded', 'not-recorded', 'unavailable', 'rate-limited']);

export function summarizeHistoryRead(report, expectedPr19Head) {
  if (!report || typeof report !== 'object' || Array.isArray(report)
      || report.complete !== true
      || !Number.isSafeInteger(report.checked) || report.checked < 1
      || !Array.isArray(report.items) || report.items.length !== report.checked
      || typeof expectedPr19Head !== 'string' || !/^[a-f0-9]{40}$/i.test(expectedPr19Head)) {
    throw new TypeError('Authenticated PR history read is incomplete or invalid.');
  }

  let loaded = 0;
  let notRecorded = 0;
  let unavailable = 0;
  let rateLimited = 0;
  let pr19 = null;

  for (const item of report.items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)
        || typeof item.repository !== 'string'
        || !Number.isSafeInteger(item.pullRequestNumber) || item.pullRequestNumber < 1
        || !HISTORY_STATES.has(item.historyStatus)) {
      throw new TypeError('Authenticated PR history item is invalid.');
    }
    for (const key of Object.keys(item)) {
      if (PRIVATE_FIELDS.has(key)) throw new Error('History output contains a prohibited text or credential field.');
    }

    if (item.historyStatus === 'loaded') {
      loaded += 1;
      if (!item.latest || typeof item.latest !== 'object' || Array.isArray(item.latest)
          || typeof item.latest.headSha !== 'string'
          || !/^[a-f0-9]{40}$/i.test(item.latest.headSha)
          || typeof item.latest.status !== 'string'
          || !Number.isSafeInteger(item.snapshotCount) || item.snapshotCount < 1) {
        throw new TypeError('Loaded history snapshot is invalid.');
      }
      for (const key of Object.keys(item.latest)) {
        if (PRIVATE_FIELDS.has(key)) throw new Error('History snapshot contains a prohibited field.');
      }
    } else if (item.historyStatus === 'not-recorded') {
      notRecorded += 1;
    } else if (item.historyStatus === 'unavailable') {
      unavailable += 1;
    } else {
      rateLimited += 1;
    }

    if (item.repository === 'conz20/Brightdesk-Developer-Tools'
        && item.pullRequestNumber === 19) {
      pr19 = item;
    }
  }

  if (!pr19 || pr19.historyStatus !== 'loaded'
      || pr19.latest?.headSha?.toLowerCase() !== expectedPr19Head.toLowerCase()) {
    throw new Error('Developer Tools PR #19 history does not match the expected current head.');
  }

  return {
    complete: true,
    checked: report.checked,
    loaded,
    notRecorded,
    unavailable,
    rateLimited,
    pr19: {
      historyStatus: pr19.historyStatus,
      headSha: pr19.latest.headSha,
      status: pr19.latest.status,
      snapshotCount: pr19.snapshotCount
    }
  };
}

function main() {
  const reportPath = process.argv[2];
  const expectedHead = process.env.BRIGHTDESK_EXPECTED_PR19_HEAD;
  if (!reportPath || !expectedHead) {
    throw new Error('Usage requires a history JSON path and BRIGHTDESK_EXPECTED_PR19_HEAD.');
  }
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  console.log(JSON.stringify(summarizeHistoryRead(report, expectedHead), null, 2));
}

const invokedPath = process.argv[1] ? pathToFileURL(resolve(process.argv[1])).href : null;
if (invokedPath === import.meta.url) {
  try {
    main();
  } catch (error) {
    process.stderr.write('Authenticated PR history read failed: ' + error.message + '\n');
    process.exitCode = 1;
  }
}
