import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const EXPECTED = new Set([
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
]);
const STATUSES = new Set(['consistent', 'mismatch', 'incomplete', 'unavailable', 'not-applicable']);
const SAFE_WARNING_KINDS = new Set([
  'endpoint-not-allowlisted',
  'empty-http-response',
  'invalid-http-response',
  'invalid-http-status',
  'invalid-json-response',
  'invalid-base64',
  'invalid-blob-content',
  'invalid-blob-sha',
  'invalid-utf8',
  'git-tree-truncated-or-invalid',
  'too-many-toolchain-files',
  'toolchain-file-size-limit',
  'toolchain-file-symlink',
  'blob-size-mismatch',
  'forbidden-or-rate-limited',
  'request-failed'
]);

export function summarizeAudit(report, cliExitCode) {
  if (!report || typeof report !== 'object' || Array.isArray(report)
      || report.schemaVersion !== 1 || report.owner !== 'conz20'
      || report.branch !== 'main' || typeof report.complete !== 'boolean'
      || !report.summary || typeof report.summary !== 'object'
      || !Array.isArray(report.repositories) || report.repositories.length !== EXPECTED.size) {
    throw new TypeError('The live toolchain audit returned an invalid portfolio report.');
  }
  if (!Number.isInteger(cliExitCode) || ![0, 1].includes(cliExitCode)) {
    throw new TypeError('The live toolchain audit returned an unexpected process status.');
  }
  const seen = new Set();
  for (const item of report.repositories) {
    if (!item || typeof item !== 'object' || typeof item.repository !== 'string'
        || !EXPECTED.has(item.repository) || seen.has(item.repository)
        || !STATUSES.has(item.status)
        || !Number.isSafeInteger(item.checkCount) || item.checkCount < 0
        || !Number.isSafeInteger(item.mismatchCount) || item.mismatchCount < 0
        || !Number.isSafeInteger(item.unknownCount) || item.unknownCount < 0) {
      throw new TypeError('The live toolchain audit contains an invalid repository result.');
    }
    seen.add(item.repository);
  }
  if (seen.size !== EXPECTED.size || [...EXPECTED].some(repository => !seen.has(repository))) {
    throw new TypeError('The live toolchain audit did not inspect the exact approved repository set.');
  }

  const summary = report.summary;
  const fields = [
    'repositoriesExpected', 'repositoriesChecked', 'repositoriesUnavailable',
    'repositoriesWithMismatches', 'repositoriesIncomplete', 'repositoriesNotApplicable',
    'checksPassed', 'checksMismatched', 'checksUnknown'
  ];
  if (fields.some(field => !Number.isSafeInteger(summary[field]) || summary[field] < 0)
      || summary.repositoriesExpected !== EXPECTED.size
      || summary.repositoriesChecked + summary.repositoriesUnavailable !== EXPECTED.size) {
    throw new TypeError('The live toolchain audit summary is inconsistent.');
  }
  if (report.complete !== (cliExitCode === 0)) {
    throw new TypeError('The live toolchain audit status does not match its command exit code.');
  }

  const lines = [
    'Brightdesk live toolchain audit — redacted summary',
    'Branch: main',
    'Repositories: ' + summary.repositoriesChecked + '/' + summary.repositoriesExpected + ' read successfully',
    'Unavailable: ' + summary.repositoriesUnavailable,
    'Repositories with mismatches: ' + summary.repositoriesWithMismatches,
    'Repositories with incomplete evidence: ' + summary.repositoriesIncomplete,
    'Repositories with no applicable toolchains: ' + summary.repositoriesNotApplicable,
    'Checks passed: ' + summary.checksPassed,
    'Checks mismatched: ' + summary.checksMismatched,
    'Checks unknown: ' + summary.checksUnknown,
    'Audit complete: ' + (report.complete ? 'yes — no mismatches or unknowns' : 'no — findings require review')
  ];
  for (const item of report.repositories.filter(entry =>
    ['consistent', 'not-applicable'].includes(entry.status)).sort((a, b) =>
    a.repository.localeCompare(b.repository))) {
    const label = item.status === 'consistent' ? 'consistent' : 'not-applicable';
    lines.push(item.repository + ': ' + label + ' (' + item.checkCount + ' checks)');
  }
  for (const item of report.repositories.filter(entry =>
    ['mismatch', 'incomplete', 'unavailable'].includes(entry.status)).sort((a, b) =>
    a.repository.localeCompare(b.repository))) {
    lines.push(item.repository + ': ' + item.status
      + ' (' + item.mismatchCount + ' mismatches; ' + item.unknownCount + ' unknown)');
    if (item.status === 'unavailable') {
      const categories = [...new Set((Array.isArray(item.warnings) ? item.warnings : [])
        .filter(warning => typeof warning === 'string'
          && (SAFE_WARNING_KINDS.has(warning) || /^http-[1-5]\\d{2}$/.test(warning))))].sort();
      lines.push('  Availability categories: ' + (categories.length ? categories.join(', ') : 'unspecified'));
    }
    const checkTypes = [...new Set((item.checks ?? [])
      .filter(check => check && check.status !== 'pass' && typeof check.id === 'string')
      .map(check => check.id))].sort();
    if (checkTypes.length) lines.push('  Check types: ' + checkTypes.join(', '));
    const unknownTypes = [...new Set((item.checks ?? [])
      .filter(check => check && check.status === 'unknown' && typeof check.id === 'string')
      .map(check => check.id))].sort();
    if (unknownTypes.length) lines.push('  Unknown check types: ' + unknownTypes.join(', '));
  }
  lines.push('Private file paths, version values, source contents and raw API errors are intentionally omitted.');
  return lines.join('\n') + '\n';
}

function main() {
  const [reportPath, exitText] = process.argv.slice(2);
  if (!reportPath || !/^(?:0|1)$/.test(exitText ?? '')) {
    throw new Error('Usage: summarize-private-toolchain-audit.mjs REPORT.json EXIT_CODE');
  }
  const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
  process.stdout.write(summarizeAudit(report, Number(exitText)));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch {
    console.error('Live toolchain audit summary could not be validated; private diagnostics withheld.');
    process.exitCode = 1;
  }
}
