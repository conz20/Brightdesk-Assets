import test from "node:test";
import assert from "node:assert/strict";
import { formatSafePrivateTestSummary, summarizeTapOutput } from "../scripts/summarize-private-test-output.mjs";

test("successful TAP output is reduced to aggregate test counts", () => {
  const summary = summarizeTapOutput("TAP version 13\n1..3\n# tests 3\n# pass 3\n# fail 0\n");
  assert.deepEqual(summary, {
    tests: 3,
    passed: 3,
    failed: 0,
    failedCaseOrdinals: [],
    assertionLines: [],
    errorTypes: []
  });
});

test("failed TAP output exposes only case ordinals, line numbers and approved error types", () => {
  const raw = [
    "TAP version 13",
    "not ok 2 - PRIVATE_TEST_NAME_DO_NOT_PUBLISH",
    "  error: 'private assertion contents must never be shown'",
    "  name: 'AssertionError'",
    "  stack: |",
    "    at TestContext.<anonymous> (tests/private-feature.test.js:123:45)",
    "1..3",
    "# tests 3",
    "# pass 2",
    "# fail 1"
  ].join("\n");
  const summary = summarizeTapOutput(raw);
  assert.deepEqual(summary, {
    tests: 3,
    passed: 2,
    failed: 1,
    failedCaseOrdinals: [2],
    assertionLines: [123],
    errorTypes: ["AssertionError"]
  });
  const safe = formatSafePrivateTestSummary(summary, 1, "To Do native-required Node tests");
  assert.match(safe, /case ordinals: 2/);
  assert.match(safe, /assertion lines: 123/);
  assert.match(safe, /error types: AssertionError/);
  assert.doesNotMatch(safe, /PRIVATE_TEST_NAME|private-feature|private assertion contents|tests\//);
});

test("malformed or empty TAP output fails closed without leaking raw text", () => {
  const summary = summarizeTapOutput("PRIVATE_TEST_NAME raw failure output");
  assert.deepEqual(summary, {
    tests: null,
    passed: null,
    failed: null,
    failedCaseOrdinals: [],
    assertionLines: [],
    errorTypes: []
  });
  const safe = formatSafePrivateTestSummary(summary, 1, "To Do native-required Node tests");
  assert.match(safe, /counts unavailable/);
  assert.doesNotMatch(safe, /PRIVATE_TEST_NAME|raw failure output/);
});
