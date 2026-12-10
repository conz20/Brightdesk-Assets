import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeCargoJsonOutput } from '../scripts/summarize-voice-clippy.mjs';

test('reports Clippy codes and counts without source text or private paths', () => {
  const records = [
    {
      reason: 'compiler-message',
      message: {
        level: 'error',
        code: { code: 'clippy::needless_borrow' },
        message: 'PRIVATE SOURCE TEXT MUST NOT BE RETURNED',
        spans: [{ file_name: 'private-voice/src/secret.rs', line_start: 234, is_primary: true }]
      }
    },
    {
      reason: 'compiler-message',
      message: {
        level: 'warning',
        code: { code: 'clippy::needless_borrow' },
        message: 'another private diagnostic',
        spans: [{ file_name: 'private-voice/src/other.rs', line_start: 281, is_primary: true }]
      }
    },
    {
      reason: 'compiler-message',
      message: {
        level: 'error',
        code: { code: 'E0382' },
        message: 'private compiler message',
        spans: [{ file_name: 'private-voice/src/private.rs', line_start: 326, is_primary: true }]
      }
    }
  ];

  const summary = summarizeCargoJsonOutput(records.map(JSON.stringify).join('\n'));
  assert.deepEqual(summary, {
    warningCount: 1,
    errorCount: 2,
    unclassifiedCount: 0,
    codes: ['E0382', 'clippy::needless_borrow'],
    lineNumbers: [234, 281, 326],
    fileLineKeys: summary.fileLineKeys,
    diagnosticKeys: summary.diagnosticKeys
  });

  assert.equal(summary.fileLineKeys.length, 3);
  assert.ok(summary.fileLineKeys.every(value => /^[a-f0-9]{12}:\d+$/.test(value)));
  assert.equal(summary.diagnosticKeys.length, 3);
  assert.ok(summary.diagnosticKeys.every(value => /^(?:E[0-9]{4}|clippy::[a-z0-9_]+|unclassified):[a-f0-9]{12}:\d+$/.test(value)));
  const serialized = JSON.stringify(summary);
  assert.equal(serialized.includes('PRIVATE SOURCE TEXT'), false);
  assert.equal(serialized.includes('private-voice'), false);
  assert.equal(serialized.includes('secret.rs'), false);
});

test('ignores non-diagnostic Cargo records and malformed lines', () => {
  const output = [
    'not-json-private-output',
    JSON.stringify({ reason: 'compiler-artifact', target: { name: 'private-target' } }),
    JSON.stringify({ reason: 'build-finished', success: false })
  ].join('\n');

  assert.deepEqual(summarizeCargoJsonOutput(output), {
    warningCount: 0,
    errorCount: 0,
    unclassifiedCount: 0,
    codes: [],
    lineNumbers: [],
    fileLineKeys: [],
    diagnosticKeys: []
  });
});

test('counts diagnostics separately while de-duplicating their identifiers', () => {
  const output = [
    JSON.stringify({ reason: 'compiler-message', message: { level: 'error', code: { code: 'clippy::needless_return' } } }),
    JSON.stringify({ reason: 'compiler-message', message: { level: 'error', code: { code: 'clippy::needless_return' } } }),
    JSON.stringify({ reason: 'compiler-message', message: { level: 'warning', code: null } })
  ].join('\n');

  assert.deepEqual(summarizeCargoJsonOutput(output), {
    warningCount: 1,
    errorCount: 2,
    unclassifiedCount: 1,
    codes: ['clippy::needless_return'],
    lineNumbers: [],
    fileLineKeys: [],
    diagnosticKeys: []
  });
});
