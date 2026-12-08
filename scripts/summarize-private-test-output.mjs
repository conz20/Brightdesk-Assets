import fs from "node:fs";
import { pathToFileURL } from "node:url";

const ERROR_TYPE_ALLOWLIST = new Set([
  "AssertionError",
  "TypeError",
  "ReferenceError",
  "SyntaxError",
  "RangeError",
  "Error",
  "ERR_ASSERTION",
  "ERR_DLOPEN_FAILED",
  "ERR_MODULE_NOT_FOUND",
  "ERR_TEST_FAILURE",
  "ERR_UNKNOWN_FILE_EXTENSION"
]);

function parseCount(output, label) {
  const match = new RegExp("^# " + label + " (\\d+)\\s*$", "m").exec(output);
  return match ? Number(match[1]) : null;
}

export function summarizeTapOutput(value) {
  const output = typeof value === "string" ? value : "";
  const failedCaseOrdinals = [...output.matchAll(new RegExp("^not ok (\\d+)\\b", "gm"))]
    .map(match => Number(match[1]))
    .filter(Number.isSafeInteger);
  const assertionLines = [...output.matchAll(new RegExp("(?:^|[\\s(])(?:tests|test)/[A-Za-z0-9._/-]+\\.test\\.(?:js|mjs):(\\d+):\\d+", "gm"))]
    .map(match => Number(match[1]))
    .filter(Number.isSafeInteger);
  const errorTypes = [...new Set([...output.matchAll(new RegExp("\\b(AssertionError|TypeError|ReferenceError|SyntaxError|RangeError|Error|ERR_ASSERTION|ERR_DLOPEN_FAILED|ERR_MODULE_NOT_FOUND|ERR_TEST_FAILURE|ERR_UNKNOWN_FILE_EXTENSION)\\b", "g"))]
    .map(match => match[1])
    .filter(value => ERROR_TYPE_ALLOWLIST.has(value)))].sort();
  const uniqueLines = [...new Set(assertionLines)].sort((a, b) => a - b);
  return Object.freeze({
    tests: parseCount(output, "tests"),
    passed: parseCount(output, "pass"),
    failed: parseCount(output, "fail"),
    failedCaseOrdinals: [...new Set(failedCaseOrdinals)].sort((a, b) => a - b).slice(0, 20),
    assertionLines: uniqueLines.slice(0, 20),
    errorTypes
  });
}

export function formatSafePrivateTestSummary(summary, exitStatus, suiteLabel = "Private Node tests") {
  const label = typeof suiteLabel === "string" && /^[A-Za-z0-9 -]{1,80}$/.test(suiteLabel)
    ? suiteLabel
    : "Private Node tests";
  const tests = Number.isSafeInteger(summary?.tests) ? summary.tests : null;
  const passed = Number.isSafeInteger(summary?.passed) ? summary.passed : null;
  const failed = Number.isSafeInteger(summary?.failed) ? summary.failed : null;
  const countPart = tests === null || passed === null || failed === null
    ? "test counts unavailable"
    : "tests=" + tests + "; passed=" + passed + "; failed=" + failed;
  if (exitStatus === 0 && failed === 0) {
    return label + " passed: " + passed + "; failed: 0.";
  }
  const cases = Array.isArray(summary?.failedCaseOrdinals) && summary.failedCaseOrdinals.length
    ? summary.failedCaseOrdinals.join(",")
    : "not-available";
  const lines = Array.isArray(summary?.assertionLines) && summary.assertionLines.length
    ? summary.assertionLines.join(",")
    : "not-available";
  const types = Array.isArray(summary?.errorTypes) && summary.errorTypes.length
    ? summary.errorTypes.join(",")
    : "not-available";
  return label + " failed; " + countPart +
    "; case ordinals: " + cases +
    "; assertion lines: " + lines +
    "; error types: " + types +
    "; exit=" + (Number.isInteger(exitStatus) ? exitStatus : "unknown") + ".";
}

function main() {
  const logPath = process.argv[2];
  const exitStatus = Number(process.argv[3]);
  const label = process.argv[4] || "Private Node tests";
  if (typeof logPath !== "string" || !logPath.trim() || !Number.isInteger(exitStatus)) {
    process.stderr.write("Private test summary arguments are invalid.\n");
    process.exitCode = 2;
    return;
  }
  let output = "";
  try {
    output = fs.readFileSync(logPath, "utf8");
  } catch {
    process.stdout.write(label + " failed; test log unavailable; exit=" + exitStatus + ".\n");
    process.exitCode = exitStatus || 1;
    return;
  }
  const safe = formatSafePrivateTestSummary(summarizeTapOutput(output), exitStatus, label);
  process.stdout.write(safe + "\n");
  if (exitStatus !== 0) process.exitCode = exitStatus;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
