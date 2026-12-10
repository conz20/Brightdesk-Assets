import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const workflow = await readFile(
  new URL("../.github/workflows/brightdesk-ai-audit-after-monitor.yml", import.meta.url),
  "utf8"
);

const expectedRepositories = [
  "Brightdesk-suite",
  "Brightdesk-Pages",
  "Brightdesk-Sheets",
  "Brightdesk-Decks",
  "Brightdesk-Notes",
  "Brightdesk-Database",
  "Brightdesk-Forms",
  "Brightdesk-AI",
  "Brightdesk-Lists",
  "Brightdesk-Planner",
  "Brightdesk-To-Do",
  "Brightdesk-Workspace",
  "Brightdesk-Fonts",
  "Brightdesk-Localization",
  "Brightdesk-Engine",
  "Brightdesk-Design-System",
  "Brightdesk-Common-Libs",
  "Brightdesk-Common-Actions",
  "Brightdesk-Developer-Tools",
  "Brightdesk-Extensions",
  "Brightdesk-Wiki",
  "Brightdesk-Release-Tools",
  "Brightdesk-Services",
  "Brightdesk-Type-Preview",
  "Brightdesk-Assets",
  "Brightdesk-Printing",
  "Brightdesk-Voice",
  "Brightdesk-Archives",
  "Brightdesk-Resource-Delivery"
];

test("AI audit follows the existing daily monitor instead of adding a second schedule", () => {
  assert.match(workflow, /workflow_run:/);
  assert.match(workflow, /workflows:\s*\n\s*- Brightdesk Project 4 daily monitor/);
  assert.match(workflow, /types:\s*\n\s*- completed/);
  assert.ok(workflow.includes("github.event.workflow_run.path == '.github/workflows/brightdesk-project4-monitor.yml'"));
  assert.match(workflow, /github\.event\.workflow_run\.event == 'schedule'/);
  assert.match(workflow, /github\.event\.workflow_run\.head_branch == 'main'/);
  assert.match(workflow, /github\.actor == 'conz20'/);
  assert.doesNotMatch(workflow, /^\s*schedule:/m);
  assert.match(workflow, /branches:\s*\n\s*- automation\/brightdesk-ai-live-audit/);
  assert.match(workflow, /github\.event_name == 'push'/);
});

test("private repository identifiers and exact commit SHA are masked before checkout logs", () => {
  const maskIndex = workflow.indexOf("- name: Mask private AI checkout identifiers before checkout");
  const checkoutIndex = workflow.indexOf("- name: Check out the private Brightdesk-AI source");
  assert.ok(maskIndex >= 0);
  assert.ok(checkoutIndex > maskIndex);
  const maskStep = workflow.slice(maskIndex, checkoutIndex);
  assert.match(maskStep, /::add-mask::/);
  assert.ok(maskStep.includes("conz20/Brightdesk-AI"));
  assert.match(maskStep, /brightdesk-ai/);
  assert.match(maskStep, /git ls-remote/);
  assert.match(maskStep, /source_sha/);
  assert.ok(maskStep.includes("^[a-f0-9]{40}$"));
});

test("scheduled audit selects the correct branch and checks out the exact masked SHA", () => {
  const maskIndex = workflow.indexOf("- name: Mask private AI checkout identifiers before checkout");
  const checkoutIndex = workflow.indexOf("- name: Check out the private Brightdesk-AI source");
  const maskStep = workflow.slice(maskIndex, checkoutIndex);
  const checkout = workflow.slice(checkoutIndex, workflow.indexOf("- name: Set up Node.js", checkoutIndex));
  assert.match(maskStep, /id: private-head/);
  assert.ok(maskStep.includes("(github.event_name == 'workflow_run' || github.event_name == 'workflow_dispatch') && 'main'"));
  assert.ok(maskStep.includes("docs/separate-readme-security-policy") ||
    maskStep.includes("fix/audit-avoid-duplicate-pr-inventory") ||
    maskStep.includes("fix/audit-rate-limit-reset-delay"));
  assert.match(maskStep, /git ls-remote/);
  assert.ok(maskStep.includes("source_sha=%s"));
  assert.ok(maskStep.includes("$GITHUB_OUTPUT"));
  assert.ok(checkout.includes("ref: ${{ steps.private-head.outputs.source_sha }}"));
  assert.ok(workflow.includes("repository: conz20/Brightdesk-AI"));
  assert.ok(workflow.includes("persist-credentials: false"));
});

test("every third-party action in the audit workflow is pinned to an immutable commit SHA", () => {
  const actions = [...workflow.matchAll(/^\s*uses:\s*([^\s#]+).*$/gm)].map(match => match[1]);
  assert.ok(actions.length >= 3);
  for (const action of actions) assert.match(action, /@[a-f0-9]{40}$/);
});

test("the one-hour installation-token issue time is recorded after token creation", () => {
  const tokenStep = workflow.indexOf("- name: Create short-lived read-only token for the approved 29 repositories");
  const issueTimeStep = workflow.indexOf("- name: Record installation token issue time for bounded retries");
  const privateCheckout = workflow.indexOf("- name: Mask private AI checkout identifiers before checkout");
  assert.ok(tokenStep >= 0 && issueTimeStep > tokenStep && privateCheckout > issueTimeStep);
  assert.ok(workflow.slice(issueTimeStep, privateCheckout).includes("BRIGHTDESK_ECOSYSTEM_TOKEN_ISSUED_AT_MS"));
  assert.ok(workflow.slice(issueTimeStep, privateCheckout).includes("date +%s"));
});

test("the GitHub App token is limited to Contents read for exactly the 29 approved repositories", () => {
  const allowlist = workflow.split("          repositories: |")[1]?.split("          permission-contents: read")[0] ?? "";
  const requested = allowlist.split("\n").slice(1).map(line => line.trim()).filter(Boolean);
  assert.deepEqual(requested, expectedRepositories);
  assert.equal(requested.length, 29);
  assert.match(workflow, /permission-contents: read/);
  assert.doesNotMatch(workflow, /permission-[a-z-]+: write/);
  assert.doesNotMatch(workflow, /permission-(issues|pull-requests|checks|statuses|actions):/);
  assert.match(workflow, /permissions:\s*contents: read/);
});

test("the AI audit cannot access or mutate the Project #4 board", () => {
  assert.doesNotMatch(workflow, /BRIGHTDESK_PROJECT_TOKEN|PROJECT4_(?:APPLY|DRY_RUN)|issue_comment/);
  assert.ok(!workflow.includes("node scripts/project-board-monitor.mjs"));
  assert.doesNotMatch(workflow, /permission-(issues|pull-requests|checks|statuses|actions):/);
  assert.doesNotMatch(workflow, /actions:\s*write|contents:\s*write/);
});

test("private reports stay on the ephemeral runner and only aggregate counts are printed", () => {
  assert.match(workflow, /npm run audit/);
  assert.match(workflow, /BRIGHTDESK_AUDIT_SUMMARY /);
  assert.match(workflow, /summary_line=/);
  assert.match(workflow, /The detailed audit report remained on the ephemeral runner/);
  assert.match(workflow, /rm -f brightdesk-ai\/brightdesk-audit-report\.md/);
  assert.match(workflow, /rm -f "\$RUNNER_TEMP"\/brightdesk-ai-\*\.log/);
  assert.doesNotMatch(workflow, /upload-artifact|actions\/upload-artifact|cat brightdesk-ai\/brightdesk-audit-report\.md/);
});


test("the private AI checkout consumes the exact masked immutable revision", () => {
  const maskIndex = workflow.indexOf("- name: Mask private AI checkout identifiers before checkout");
  const checkoutIndex = workflow.indexOf("- name: Check out the private Brightdesk-AI source");
  const nodeIndex = workflow.indexOf("- name: Set up Node.js", checkoutIndex);
  assert.ok(maskIndex >= 0 && maskIndex < checkoutIndex && nodeIndex > checkoutIndex);
  const maskStep = workflow.slice(maskIndex, checkoutIndex);
  const checkout = workflow.slice(checkoutIndex, nodeIndex);
  assert.match(maskStep, /id: private-head/);
  assert.match(maskStep, /git ls-remote/);
  assert.ok(maskStep.includes("source_sha=%s"));
  assert.ok(maskStep.includes("$GITHUB_OUTPUT"));
  assert.ok(checkout.includes("ref: ${{ steps.private-head.outputs.source_sha }}"));
  assert.ok(checkout.includes("persist-credentials: false"));
});

test("the workflow verifies the checked-out private AI commit against the resolved SHA before running tests", () => {
  const checkoutIndex = workflow.indexOf("- name: Check out the private Brightdesk-AI source");
  const verifyIndex = workflow.indexOf("- name: Verify exact private Brightdesk-AI source revision");
  const runtimeIndex = workflow.indexOf("- name: Set up Node.js", checkoutIndex);
  assert.ok(checkoutIndex >= 0);
  assert.ok(verifyIndex > checkoutIndex);
  assert.ok(runtimeIndex > verifyIndex);
  const verifyStep = workflow.slice(verifyIndex, runtimeIndex);
  assert.match(verifyStep, /git rev-parse HEAD/);
  assert.match(verifyStep, /EXPECTED_SOURCE_SHA/);
  assert.match(verifyStep, /Exact private Brightdesk-AI source revision verified/);
});


test("live portfolio audit runs only after passing native-required tests and removes private output", () => {
  const nodeTests = workflow.indexOf("- name: Run the complete Brightdesk-AI Node suite privately");
  const audit = workflow.indexOf("- name: Run the live read-only 29-repository audit privately");
  const cleanup = workflow.indexOf("- name: Remove private audit output and diagnostics");
  assert.ok(nodeTests >= 0 && audit > nodeTests && cleanup > audit);
  const auditStep = workflow.slice(audit, cleanup);
  assert.match(auditStep, /BRIGHTDESK_ECOSYSTEM_READ:/);
  assert.match(auditStep, /npm run audit/);
  assert.match(auditStep, /BRIGHTDESK_AUDIT_SUMMARY/);
  assert.doesNotMatch(auditStep, /cat brightdesk-audit-report|upload-artifact|GITHUB_STEP_SUMMARY/);
  const cleanupStep = workflow.slice(cleanup);
  assert.match(cleanupStep, /if: always\(\)/);
  assert.match(cleanupStep, /rm -f brightdesk-ai\/brightdesk-audit-report\.md/);
  assert.match(cleanupStep, /brightdesk-ai-\*\.log/);
});


test("Node test failures use shell-only private diagnostics without a heredoc", () => {
  const nodeStart = workflow.indexOf("- name: Run the complete Brightdesk-AI Node suite privately");
  const auditStart = workflow.indexOf("- name: Run the live read-only 29-repository audit privately");
  assert.ok(nodeStart >= 0 && auditStart > nodeStart);
  const nodeStep = workflow.slice(nodeStart, auditStart);
  assert.match(nodeStep, /--test-reporter=spec/);
  assert.match(nodeStep, /error_codes=/);
  assert.ok(nodeStep.includes(String.raw`grep -Eo '\[ERR_[A-Z0-9_]+\]'`));
  assert.ok(nodeStep.includes(String.raw`sed -n 's/^not ok \([0-9][0-9]*\).*/\1/p'`));
  assert.ok(nodeStep.includes(String.raw`withheld.\n'`));
  assert.ok(!nodeStep.includes(String.raw`withheld.\\n'`));
  assert.match(nodeStep, /error_names=/);
  assert.match(nodeStep, /failure_types=/);
  assert.match(nodeStep, /error codes: %s; error types: %s; failure types: %s/);
  assert.match(nodeStep, /Private names, values and paths withheld/);
  assert.doesNotMatch(nodeStep, /<<'NODE'|^\\s+NODE\\s*$/m);
});

test("the follow-on workflow documents conservative REST API pacing", () => {
  assert.match(workflow, /conservative 1\.5-second interval between read-only Contents and Git-data requests/);
  assert.doesNotMatch(workflow, /spaces Search reads/);
});


test("the read-only portfolio sweep has enough hosted-runner time for conservative API pacing", () => {
  assert.match(workflow, /timeout-minutes: 90/);
  assert.doesNotMatch(workflow, /runs-on: self-hosted/);
});


test("the hosted audit documents its names-free aggregate PR failure diagnostics", () => {
  assert.match(workflow, /aggregate counts and scrubbed names-free PR error patterns/);
  assert.match(workflow, /BRIGHTDESK_AUDIT_SUMMARY/);
  assert.doesNotMatch(workflow, /cat brightdesk-ai\/brightdesk-audit-report\.md|upload-artifact/);
});


test("portfolio token includes only read-only Contents access", async () => {
  const contents = await readFile(
    new URL("../.github/workflows/brightdesk-ai-audit-after-monitor.yml", import.meta.url),
    "utf8"
  );
  const tokenStart = contents.indexOf("- name: Create short-lived read-only token for the approved 29 repositories");
  const checkoutStart = contents.indexOf("- name: Mask private AI checkout identifiers before checkout", tokenStart);
  assert.ok(tokenStart >= 0 && checkoutStart > tokenStart);
  const tokenStep = contents.slice(tokenStart, checkoutStart);
  assert.match(tokenStep, /permission-contents: read/);
  assert.doesNotMatch(tokenStep, /permission-[a-z-]+: write|permission-(issues|pull-requests|checks|statuses|actions):/);
});


test("push validation runs source tests only unless the owner explicitly requests one live audit", () => {
  const auditStart = workflow.indexOf("- name: Run the live read-only 29-repository audit privately");
  const cleanupStart = workflow.indexOf("- name: Remove private audit output and diagnostics", auditStart);
  assert.ok(auditStart >= 0 && cleanupStart > auditStart);
  const auditStep = workflow.slice(auditStart, cleanupStart);
  const concurrencyStart = workflow.indexOf("concurrency:");
  const jobsStart = workflow.indexOf("\n\njobs:", concurrencyStart);
  const concurrency = workflow.slice(concurrencyStart, jobsStart);
  assert.ok(concurrency.includes("github.event_name == 'workflow_run'"));
  assert.ok(concurrency.includes("github.event_name == 'workflow_dispatch'"));
  assert.ok(concurrency.includes("contains(github.event.head_commit.message, '[run-portfolio-audit]')"));
  assert.ok(concurrency.includes("'live-audit'") && concurrency.includes("'validation'"));
  assert.match(concurrency, /cancel-in-progress:\s*false/);
  assert.match(auditStep, /if:\s*>-/);
  assert.match(auditStep, /github\.event_name == 'workflow_run'/);
  assert.match(auditStep, /github\.event_name == 'workflow_dispatch'/);
  assert.ok(!auditStep.includes("github.sha =="));
  assert.ok(auditStep.includes("contains(github.event.head_commit.message, '[run-portfolio-audit]')"));
  assert.match(auditStep, /github\.actor == 'conz20'/);
  assert.match(auditStep, /refs\/heads\/automation\/brightdesk-ai-live-audit/);
  assert.doesNotMatch(workflow, /^\s*schedule:/m);
});


test("scheduled portfolio audit runs only after the existing Project #4 monitor succeeds", () => {
  const auditJob = workflow.slice(workflow.indexOf("  audit:"));
  assert.match(auditJob, /github\.event\.workflow_run\.conclusion == 'success'/);
});


test("the read-only portfolio audit supports an owner-initiated manual run on main", () => {
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /github\.event_name == 'workflow_dispatch'/);
  assert.ok(workflow.includes("(github.event_name == 'workflow_run' || github.event_name == 'workflow_dispatch') && 'main'"));
  const auditStart = workflow.indexOf("- name: Run the live read-only 29-repository audit privately");
  const cleanupStart = workflow.indexOf("- name: Remove private audit output and diagnostics", auditStart);
  assert.ok(auditStart >= 0 && cleanupStart > auditStart);
  assert.match(workflow.slice(auditStart, cleanupStart), /if:\s*>-\s*github\.event_name == 'workflow_run'\s*\|\|\s*github\.event_name == 'workflow_dispatch'/);
  assert.match(workflow, /github\.actor == 'conz20'\s*&&\s*github\.ref == 'refs\/heads\/main'/);
});

test("the short-lived token verifies Contents read access for all 29 repositories and all 16 private repositories", () => {
  const start = workflow.indexOf("- name: Verify read-only Contents access across all 29 approved repositories");
  const end = workflow.indexOf("- name: Mask private AI checkout identifiers before checkout", start);
  assert.ok(start >= 0 && end > start);
  const step = workflow.slice(start, end);
  const repositoryBlock = step.split("repositories=(")[1]?.split(")")[0] ?? "";
  const repositories = repositoryBlock.trim().split(/\s+/).filter(Boolean);
  assert.deepEqual(repositories, expectedRepositories);
  const privateBlock = step.split("private_repositories=(")[1]?.split(")")[0] ?? "";
  const privateRepositories = privateBlock.trim().split(/\s+/).filter(Boolean);
  const expectedPrivateRepositories = [
    "Brightdesk-AI", "Brightdesk-Notes", "Brightdesk-Lists",
    "Brightdesk-Fonts", "Brightdesk-Localization", "Brightdesk-Engine",
    "Brightdesk-Common-Libs", "Brightdesk-Common-Actions",
    "Brightdesk-Developer-Tools", "Brightdesk-Release-Tools",
    "Brightdesk-Services", "Brightdesk-Type-Preview", "Brightdesk-Printing",
    "Brightdesk-Voice", "Brightdesk-Archives", "Brightdesk-Resource-Delivery"
  ];
  assert.deepEqual(privateRepositories, expectedPrivateRepositories);
  assert.match(step, /\/contents\/README\.md"/);
  assert.match(step, /status.*200/s);
  assert.match(step, /private_readable/);
  assert.match(step, /all %s repositories readable/);
  assert.match(step, /all %s private repositories/);
});
