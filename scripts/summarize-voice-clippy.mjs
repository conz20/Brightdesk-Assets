import { createHash } from 'node:crypto';
import { readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function summarizeCargoJsonOutput(output) {
  let warningCount = 0;
  let errorCount = 0;
  let unclassifiedCount = 0;
  const codes = new Set();
  const lineNumbers = new Set();
  const fileLineKeys = new Set();
  const diagnosticKeys = new Set();

  for (const line of String(output).split(/\r?\n/)) {
    if (!line.trim()) continue;

    let record;
    try {
      record = JSON.parse(line);
    } catch {
      continue;
    }

    if (record.reason !== 'compiler-message' || !record.message) continue;
    const { level, code } = record.message;
    if (level !== 'warning' && level !== 'error') continue;

    if (level === 'warning') warningCount += 1;
    else errorCount += 1;

    const value = code?.code;
    const diagnosticCode =
      typeof value === 'string' && (/^clippy::[a-z0-9_]+$/.test(value) || /^E[0-9]{4}$/.test(value))
        ? value
        : 'unclassified';

    for (const span of Array.isArray(record.message.spans) ? record.message.spans : []) {
      if (span.is_primary === true && Number.isInteger(span.line_start) && span.line_start > 0) {
        lineNumbers.add(span.line_start);
        if (typeof span.file_name === 'string' && span.file_name.trim()) {
          const suffix = span.file_name.replace(/\\/g, '/')
            .split('/')
            .filter(Boolean)
            .slice(-4)
            .join('/');
          if (suffix) {
            const fileKey = createHash('sha256').update(suffix).digest('hex').slice(0, 12);
            fileLineKeys.add(fileKey + ':' + span.line_start);
            diagnosticKeys.add(diagnosticCode + ':' + fileKey + ':' + span.line_start);
          }
        }
      }
    }

    if (diagnosticCode !== 'unclassified') {
      codes.add(diagnosticCode);
    } else {
      unclassifiedCount += 1;
    }
  }

  return {
    warningCount,
    errorCount,
    unclassifiedCount,
    codes: [...codes].sort(),
    lineNumbers: [...lineNumbers].sort((left, right) => left - right),
    fileLineKeys: [...fileLineKeys].sort(),
    diagnosticKeys: [...diagnosticKeys].sort()
  };
}

function main() {
  const [logPath, statusText] = process.argv.slice(2);
  if (!logPath || !/^[0-9]+$/.test(statusText ?? '')) {
    console.error('Usage: summarize-voice-clippy.mjs <log-file> <cargo-exit-code>');
    process.exitCode = 2;
    return;
  }

  const cargoStatus = Number(statusText);
  try {
    const summary = summarizeCargoJsonOutput(readFileSync(logPath, 'utf8'));
    if (cargoStatus === 0) {
      console.log('Voice Rust Clippy passed.');
      return;
    }

    for (const code of summary.codes) {
      if (code.startsWith('clippy::')) console.log('Voice Clippy lint: ' + code);
      else console.log('Rust compiler diagnostic: ' + code);
    }
    if (summary.diagnosticKeys.length) {
      console.log('Voice Clippy diagnostic IDs (paths withheld): ' + summary.diagnosticKeys.join(', '));
    }
    console.log(
      'Voice Clippy summary: ' +
      summary.warningCount + ' warnings; ' +
      summary.errorCount + ' errors; ' +
      summary.unclassifiedCount + ' unclassified diagnostics.'
    );
    console.log('Private paths and source text withheld.');
    process.exitCode = cargoStatus || 1;
  } catch {
    console.log('Voice Rust Clippy summary unavailable; private diagnostics withheld.');
    process.exitCode = cargoStatus || 1;
  } finally {
    try {
      rmSync(logPath, { force: true });
    } catch {
      // Temporary diagnostics must not be retained by the workflow.
    }
  }
}

if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  main();
}
