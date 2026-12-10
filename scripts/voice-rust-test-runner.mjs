import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export const VOICE_RUST_TEST_TARGETS = new Set([
  'capture',
  'device_catalog',
  'device_discovery',
  'dictation_session',
  'input_config',
  'recognition_worker',
  'resample',
  'speech_rate',
  'spsc_buffer',
]);

export function summarizeCargoTestOutput(output) {
  const lines = String(output ?? '').split(/\r?\n/);
  const safe = [];

  for (const line of lines) {
    const failed = line.match(/^test ([A-Za-z0-9_:]+) \.\.\. FAILED$/);
    if (failed) safe.push(`Voice failing test: ${failed[1]}`);

    const summary = line.match(/^test result: (?:ok|FAILED)\. (\d+) passed; (\d+) failed/);
    if (summary) {
      safe.push(`Voice test summary: ${summary[1]} passed; ${summary[2]} failed.`);
    }
  }

  const diagnosticCodes = [...new Set(
    String(output ?? '').match(/error\[E\d+\]/g) ?? [],
  )];
  for (const code of diagnosticCodes) {
    safe.push(`Rust compiler diagnostic ${code.slice(6, -1)}`);
  }

  const sourceLines = [...new Set(
    [...String(output ?? '').matchAll(/--> [^:\r\n]+:(\d+):\d+/g)]
      .map((match) => match[1]),
  )];
  for (const line of sourceLines) safe.push(`Rust source line ${line}`);

  return safe;
}

function run() {
  const target = process.argv[2];
  if (!VOICE_RUST_TEST_TARGETS.has(target)) {
    console.error('Unsupported private Voice Rust test target.');
    process.exitCode = 2;
    return;
  }

  const result = spawnSync(
    'cargo',
    ['test', '-p', 'brightdesk-voice-audio', '--all-features', '--test', target, '--locked'],
    { encoding: 'utf8', maxBuffer: 8 * 1024 * 1024, windowsHide: true },
  );

  const output = `${result.stdout ?? ''}\n${result.stderr ?? ''}`;
  const summary = summarizeCargoTestOutput(output);

  if (result.status === 0) {
    const testSummary = summary.find((line) => line.startsWith('Voice test summary:'));
    console.log(testSummary ?? `Private Voice Rust test target ${target} passed.`);
    return;
  }

  for (const line of summary) console.error(line);
  console.error(`Private Voice Rust test target ${target} failed; private diagnostics withheld.`);
  process.exitCode = result.status ?? 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run();
}
