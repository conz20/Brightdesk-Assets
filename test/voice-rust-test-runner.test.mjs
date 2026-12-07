import test from 'node:test';
import assert from 'node:assert/strict';
import {
  summarizeCargoTestOutput,
  VOICE_RUST_TEST_TARGETS,
} from '../scripts/voice-rust-test-runner.mjs';

test('allows only the named private Voice Rust integration-test targets', () => {
  assert.ok(VOICE_RUST_TEST_TARGETS.has('input_config'));
  assert.ok(VOICE_RUST_TEST_TARGETS.has('capture'));
  assert.equal(VOICE_RUST_TEST_TARGETS.has('../Cargo.toml'), false);
});

test('reports successful Voice test counts without exposing full test output', () => {
  const summary = summarizeCargoTestOutput(
    'test chooses_supported_config ... ok\ntest result: ok. 8 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out',
  );
  assert.deepEqual(summary, ['Voice test summary: 8 passed; 0 failed.']);
});

test('reports only failing test names and aggregate counts', () => {
  const summary = summarizeCargoTestOutput(
    'test input_range_fallback ... FAILED\ntest result: FAILED. 7 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out',
  );
  assert.deepEqual(summary, [
    'Voice failing test: input_range_fallback',
    'Voice test summary: 7 passed; 1 failed.',
  ]);
});

test('reports compiler diagnostic codes and line numbers without private paths or source text', () => {
  const summary = summarizeCargoTestOutput(
    'error[E0034]: multiple applicable items in scope\n --> /private/worktree/src/lib.rs:936:14\n936 | private source content',
  );
  assert.deepEqual(summary, [
    'Rust compiler diagnostic E0034',
    'Rust source line 936',
  ]);
  assert.doesNotMatch(summary.join('\n'), /private|worktree|private source content|lib\.rs/);
});
