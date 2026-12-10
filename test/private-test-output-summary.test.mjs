import fs from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import {
  summarizeTapOutput,
  formatSafePrivateTestSummary
} from "../scripts/summarize-private-test-output.mjs";

test("summarizes TAP failures without exposing private test names or paths", () => {
  const output = [
    "TAP version 13",
    "not ok 2 - private test title",
    "  error:",
    "    name: AssertionError",
    "    code: ERR_ASSERTION",
    "  stack: tests/private-suite.test.mjs:42:7",
    "not ok 5 - another private test title",
    "  error:",
    "    name: TypeError",
    "  stack: tests/other-suite.test.js:53:9",
    "# tests 7",
    "# pass 5",
    "# fail 2"
  ].join("\n");
  const summary = summarizeTapOutput(output);
  assert.deepEqual(summary, {
    tests: 7,
    passed: 5,
    failed: 2,
    failedCaseOrdinals: [2, 5],
    assertionLines: [42, 53],
    errorTypes: ["AssertionError", "ERR_ASSERTION", "TypeError"]
  });
  const safe = formatSafePrivateTestSummary(summary, 1, "To Do native-required Node tests");
  assert.match(safe, /tests=7; passed=5; failed=2/);
  assert.match(safe, /case ordinals: 2,5/);
  assert.match(safe, /assertion lines: 42,53/);
  assert.doesNotMatch(safe, /private test title|private-suite|other-suite/);
});

test("extracts assertion line numbers from absolute Unix and Windows file paths without exposing paths", () => {
  const output = [
    "not ok 1 - private test title",
    "  stack: file:///home/runner/work/private-printing/test/private-suite.test.mjs:88:9",
    "  stack: C:\\runner\\_work\\private-printing\\test\\windows-suite.test.js:17:3",
    "# tests 1",
    "# pass 0",
    "# fail 1"
  ].join("\n");
  const summary = summarizeTapOutput(output);
  assert.deepEqual(summary.assertionLines, [17, 88]);
  const safe = formatSafePrivateTestSummary(summary, 1, "Printing tests");
  assert.match(safe, /assertion lines: 17,88/);
  assert.ok(!safe.includes("private-suite"));
  assert.ok(!safe.includes("windows-suite"));
  assert.ok(!safe.includes("file:///"));
  assert.ok(!safe.includes("C:\\"));
});

test("formats a passing TAP summary without exposing test names", () => {
  const summary = summarizeTapOutput([
    "TAP version 13",
    "ok 1 - private test title",
    "# tests 1",
    "# pass 1",
    "# fail 0"
  ].join("\n"));
  assert.equal(
    formatSafePrivateTestSummary(summary, 0, "To Do native-required Node tests"),
    "To Do native-required Node tests passed: 1; failed: 0."
  );
});

test("preserves active cross-platform validation when a newer commit arrives", () => {
  const workflow = fs.readFileSync(
    new URL("../.github/workflows/developer-tools-pr19-cross-platform.yml", import.meta.url),
    "utf8"
  );
  assert.match(workflow, /cancel-in-progress:\s*false/);
});
