import test from "node:test";
import assert from "node:assert/strict";
import { formatNpmAuditSummary, summarizeNpmAuditReport } from "../scripts/summarize-private-npm-audit.mjs";
import { readFile } from "node:fs/promises";

test("private npm audit output contains only aggregate severity and fix counts", () => {
  const report = {
    metadata: { vulnerabilities: { critical: 1, high: 2, moderate: 3, low: 4, info: 0 } },
    vulnerabilities: {
      "private-workspace-package": {
        severity: "high",
        range: ">=1.0.0 <2.0.0",
        fixAvailable: { name: "private-patched-package", version: "2.0.0", isSemVerMajor: true },
        via: [{ url: "https://github.com/advisories/GHSA-private-1234-5678" }]
      },
      "private-transitive-package": { severity: "moderate", fixAvailable: true, via: [] },
      "unfixed-private-package": { severity: "low", fixAvailable: false, via: [] }
    }
  };
  const summary = formatNpmAuditSummary(summarizeNpmAuditReport(report, 1), "Workspace");
  assert.match(summary, /critical=1, high=2, moderate=3, low=4, info=0/);
  assert.match(summary, /affected packages=3/);
  assert.match(summary, /fixes available=2/);
  assert.match(summary, /major fixes required=1/);
  assert.match(summary, /exit=1/);
  for (const secret of ["private-workspace-package", "private-patched-package", "private-transitive-package", "unfixed-private-package", "GHSA-private", "1.0.0", "2.0.0"]) {
    assert.ok(!summary.includes(secret), secret);
  }
});

test("npm audit API failures expose only a validated error code", () => {
  const summary = formatNpmAuditSummary(
    summarizeNpmAuditReport({ error: { code: "ENOSPC", summary: "private package details" } }, 1),
    "To Do"
  );
  assert.equal(summary, "To Do could not complete; error code=ENOSPC; exit=1.");
  assert.ok(!summary.includes("private package details"));
});

test("malformed audit output fails closed without exposing report contents", () => {
  const summary = formatNpmAuditSummary(summarizeNpmAuditReport(null, 2), "Workspace");
  assert.equal(summary, "Workspace could not complete; error code=INVALID_REPORT; exit=2.");
});

test("both private dependency audit steps use the aggregate-only summariser", async () => {
  const workflow = await readFile(new URL("../.github/workflows/developer-tools-pr19-cross-platform.yml", import.meta.url), "utf8");
  assert.match(workflow, /Diagnose To Do npm audit with aggregate-only summary/);
  assert.match(workflow, /Diagnose Workspace npm audit with aggregate-only summary/);
  assert.equal((workflow.match(/summarize-private-npm-audit\.mjs/g) || []).length, 2);
  assert.ok(workflow.includes("steps.todo-private-checkout.outcome == 'success'"));
  assert.ok(workflow.includes("steps.workspace-private-checkout.outcome == 'success'"));
});

test("private repository lockfiles and release reports are never uploaded as public artifacts", async () => {
  const workflow = await readFile(new URL("../.github/workflows/developer-tools-pr19-cross-platform.yml", import.meta.url), "utf8");
  assert.doesNotMatch(workflow, /actions\/upload-artifact|upload-artifact/);
  assert.doesNotMatch(workflow, /private-(?:todo|workspace)\/package-lock\.json/);
  assert.doesNotMatch(workflow, /private-(?:todo|workspace)\/reports\/release/);
});
