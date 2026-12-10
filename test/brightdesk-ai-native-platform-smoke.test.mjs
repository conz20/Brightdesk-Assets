import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const workflow = await readFile(
  new URL("../.github/workflows/brightdesk-ai-native-platform-smoke.yml", import.meta.url),
  "utf8"
);

test("native platform smoke is owner-only and has no daily schedule", () => {
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /github\.actor == 'conz20'/);
  assert.match(workflow, /refs\/heads\/automation\/brightdesk-ai-live-audit/);
  assert.doesNotMatch(workflow, /^\s*schedule:/m);
});

test("native smoke matrix covers Linux, Windows and macOS standard hosted runners", () => {
  assert.ok(workflow.includes("os: ubuntu-latest"));
  assert.ok(workflow.includes("os: windows-latest"));
  assert.ok(workflow.includes("os: macos-latest"));
  assert.ok(workflow.includes("platform: Linux"));
  assert.ok(workflow.includes("platform: Windows"));
  assert.ok(workflow.includes("platform: macOS"));
  assert.doesNotMatch(workflow, /self-hosted|larger runner|macos-.*large|windows-.*large/i);
  assert.match(workflow, /fail-fast: false/);
});

test("private AI source uses a temporary read-only token and masked exact-SHA checkout", () => {
  const tokenStart = workflow.indexOf("- name: Create short-lived Contents-read token");
  const maskStart = workflow.indexOf("- name: Mask private checkout identifiers before checkout logs");
  const checkoutStart = workflow.indexOf("- name: Check out private Brightdesk-AI at the resolved exact SHA");
  const nodeStart = workflow.indexOf("- name: Set up Node.js", checkoutStart);
  assert.ok(tokenStart >= 0 && maskStart > tokenStart && checkoutStart > maskStart && nodeStart > checkoutStart);
  const token = workflow.slice(tokenStart, maskStart);
  const mask = workflow.slice(maskStart, checkoutStart);
  const checkout = workflow.slice(checkoutStart, nodeStart);
  assert.ok(token.includes("repositories: |\n            Brightdesk-AI"));
  assert.match(token, /permission-contents: read/);
  assert.doesNotMatch(token, /permission-[a-z-]+: write|permission-(issues|pull-requests|checks|statuses|actions):/);
  assert.ok(mask.includes("id: private-head"));
  assert.ok(mask.includes("git ls-remote"));
  assert.match(mask, /::add-mask::/);
  assert.ok(mask.includes("source_sha=%s"));
  assert.ok(checkout.includes("ref: ${{ steps.private-head.outputs.source_sha }}"));
  assert.ok(checkout.includes("persist-credentials: false"));
});

test("all three platforms use pinned Node and Rust toolchains and build native Node-API", () => {
  assert.match(workflow, /node-version: "26\.14\.0"/);
  assert.match(workflow, /toolchain: 1\.100\.1/);
  assert.match(workflow, /cargo fmt --manifest-path rust\/Cargo\.toml --all -- --check/);
  assert.match(workflow, /cargo clippy --manifest-path rust\/Cargo\.toml --workspace --all-targets --locked -- -D warnings/);
  assert.match(workflow, /cargo test --manifest-path rust\/Cargo\.toml --workspace --locked/);
  assert.match(workflow, /npm run native:build/);
  assert.match(workflow, /BRIGHTDESK_REQUIRE_NATIVE_ENGINE: "1"/);
  assert.match(workflow, /npm test -- --test-reporter=tap/);
});

test("platform job has no Project 4 token, model API, report upload or raw diagnostic output", () => {
  assert.doesNotMatch(workflow, /BRIGHTDESK_PROJECT_TOKEN|GEMINI_API_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY/);
  assert.doesNotMatch(workflow, /PROJECT4_APPLY|PROJECT4_DRY_RUN|project-board-monitor\.mjs/);
  assert.doesNotMatch(workflow, /upload-artifact|actions\/upload-artifact|cat node-tests-private\.tap/);
  assert.match(workflow, /private diagnostics withheld/);
  assert.match(workflow, /Remove private diagnostics/);
});

test("all third-party actions are pinned to immutable commit SHAs", () => {
  const actions = [...workflow.matchAll(/^\s*uses:\s*([^\s#]+).*$/gm)].map(match => match[1]);
  assert.ok(actions.length >= 3);
  for (const action of actions) assert.match(action, /@[a-f0-9]{40}$/);
});


test("native-test failures report only counts, ordinals and assertion line numbers", () => {
  assert.match(workflow, /const failed = output\.filter\(line => \/\^not ok/);
  assert.match(workflow, /const locations = output\.filter\(line => \/location:\/\.test\(line\)/);
  assert.match(workflow, /const stackLines = output\.filter/);
  assert.match(workflow, /const stackLocations = stackLines\.map/);
  assert.ok(workflow.includes("const errorCodes = output.map"));
  assert.ok(workflow.includes("const errorNames = output.map"));
  assert.ok(workflow.includes("const failureTypes = output.map"));
  assert.ok(workflow.includes("--test-reporter=spec"));
  assert.ok(workflow.includes("const specOutput = readFileSync(specLogPath"));
  assert.ok(workflow.includes("const specLineNumbers = specStackLines.map"));
  assert.ok(workflow.includes('"; error code(s): " + safeCodes'));
  assert.ok(workflow.includes('"; error type(s): " + safeNames'));
  assert.ok(workflow.includes('"; failure type(s): " + safeFailureTypes'));
  assert.match(workflow, /test case ordinal\(s\)/);
  assert.match(workflow, /assertion line\(s\)/);
  assert.match(workflow, /Private names and paths withheld/);
  assert.doesNotMatch(workflow, /console\.log\(.*(?:test name|private path|raw output)/i);
});


test("isolated Node test diagnostics initialise both private log paths before running each bucket", () => {
  const start = workflow.indexOf("- name: Run isolated and full Node tests with the native engine required");
  const next = workflow.indexOf("\n      - name:", start + 10);
  assert.ok(start >= 0 && next > start);
  const nodeStep = workflow.slice(start, next);
  const specLog = nodeStep.indexOf('spec_log="$RUNNER_TEMP/brightdesk-ai-platform-node-bucket-');
  const testCommand = nodeStep.indexOf('if node --test --test-reporter=tap');
  assert.ok(specLog >= 0 && testCommand > specLog);
});


test("every native platform executes audit and Project #4 monitor regression suites", () => {
  const nodeStepStart = workflow.indexOf("- name: Run isolated and full Node tests with the native engine required");
  const cleanupStart = workflow.indexOf("- name: Remove private diagnostics", nodeStepStart);
  assert.ok(nodeStepStart >= 0 && cleanupStart > nodeStepStart);
  const nodeStep = workflow.slice(nodeStepStart, cleanupStart);
  assert.ok(nodeStep.includes("test/audit-core.test.mjs"));
  assert.ok(nodeStep.includes("test/project-board-monitor.test.mjs"));
});
