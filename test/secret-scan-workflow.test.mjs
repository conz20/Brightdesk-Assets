import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const workflow = readFileSync(new URL("../.github/workflows/secret-scan.yml", import.meta.url), "utf8");

test("Betterleaks is pinned to the official binary release and SHA-256 digest", () => {
  assert.ok(workflow.includes("Betterleaks 2.0.3"));
  assert.ok(workflow.includes("https://github.com/betterleaks/betterleaks/releases/download/v2.0.3/betterleaks_2.0.3_linux_x64.tar.gz"));
  assert.ok(workflow.includes("08300905d9c526a19712779ba05084a734ed9fdcc633da72a8ec4a708a6ba2ac"));
});

test("secret scanning covers full Git history without persisting or validating credentials", () => {
  assert.ok(workflow.includes("pull_request:"));
  assert.ok(workflow.includes("branches: [main, security/betterleaks-history-scan]"));
  assert.ok(workflow.includes("fetch-depth: 0"));
  assert.ok(workflow.includes("persist-credentials: false"));
  assert.ok(workflow.includes("BETTERLEAKS_BIN=$binary"));
  assert.ok(workflow.includes('"$BETTERLEAKS_BIN" git . --redact --ignore-file .betterleaksignore --output "$report"'));
  assert.ok(workflow.includes(".findings[]?"));
  assert.ok(workflow.includes(".match.fingerprint"));
  assert.ok(workflow.includes("exit \"$scan_status\""));
  const ignore = readFileSync(new URL("../.betterleaksignore", import.meta.url), "utf8");
  assert.ok(ignore.includes("2bb80d537b1da3e38bd30361aa855686bde0eacd7162fef6a25fe97bf527a25b"));
  assert.match(ignore, /synthetic negative-test password/);
  assert.ok(!workflow.includes("--offline"));
  assert.ok(!workflow.includes("--validate"));
  assert.ok(!workflow.includes("--analyze"));
  assert.ok(!workflow.includes("betterleaks revoke"));
  assert.ok(workflow.includes("contents: read"));
  assert.ok(!workflow.includes("--validate"));
  assert.ok(!workflow.includes("--analyze"));
  assert.ok(!workflow.includes("betterleaks revoke"));
  assert.ok(!workflow.includes("contents: write"));
});
