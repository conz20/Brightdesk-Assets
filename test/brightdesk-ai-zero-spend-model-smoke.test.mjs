import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const workflow = await readFile(
  new URL("../.github/workflows/brightdesk-ai-zero-spend-model-smoke.yml", import.meta.url),
  "utf8"
);

test("local model smoke is manual and owner-only, with no schedule", () => {
  assert.match(workflow, /workflow_dispatch:/);
  assert.doesNotMatch(workflow, /^\s*schedule:/m);
  assert.match(workflow, /github\.actor == 'conz20'/);
  assert.match(workflow, /github\.ref == 'refs\/heads\/automation\/brightdesk-ai-live-audit'/);
  assert.match(workflow, /runs-on: ubuntu-latest/);
  assert.doesNotMatch(workflow, /self-hosted|macos-|windows-|larger runner/i);
});

test("private Brightdesk-AI checkout uses one short-lived read-only token", () => {
  const tokenStep = workflow.slice(
    workflow.indexOf("- name: Create short-lived Contents-read token"),
    workflow.indexOf("- name: Mask private checkout identifiers")
  );
  assert.ok(tokenStep.includes("repositories: |\n            Brightdesk-AI"));
  assert.match(tokenStep, /permission-contents: read/);
  assert.doesNotMatch(tokenStep, /permission-[a-z-]+: write|permission-(issues|pull-requests|checks|statuses|actions):/);
  const maskIndex = workflow.indexOf("- name: Mask private checkout identifiers");
  const checkoutIndex = workflow.indexOf("- name: Check out the private Brightdesk-AI source");
  assert.ok(maskIndex >= 0 && checkoutIndex > maskIndex);
  const maskStep = workflow.slice(maskIndex, checkoutIndex);
  assert.ok(maskStep.includes("conz20/Brightdesk-AI"));
  assert.match(maskStep, /::add-mask::/);
  assert.match(maskStep, /git ls-remote/);
  assert.match(maskStep, /source_sha/);
  const checkout = workflow.slice(checkoutIndex, workflow.indexOf("- name: Set up Node.js",checkoutIndex));
  assert.match(checkout, /persist-credentials: false/);
  assert.ok(checkout.includes("ref: ${{ steps.private-head.outputs.source_sha }}"));
});

test("every third-party workflow action is pinned to an immutable commit SHA", () => {
  const actions = [...workflow.matchAll(/^\s*uses:\s*([^\s#]+).*$/gm)].map(match => match[1]);
  assert.ok(actions.length >= 4);
  for (const action of actions) {
    assert.match(action, /@[a-f0-9]{40}$/);
  }
});

test("local Qwen model binaries are pinned by revision and SHA-256", () => {
  assert.match(workflow, /llama-b10343-bin-ubuntu-x64\.tar\.gz/);
  assert.match(workflow, /LLAMA_SHA256="[a-f0-9]{64}"/);
  assert.match(workflow, /Qwen3-4B-Q4_K_M\.gguf/);
  assert.match(workflow, /CHAT_MODEL_SHA256="[a-f0-9]{64}"/);
  assert.match(workflow, /Qwen3-Embedding-0\.6B-Q8_0\.gguf/);
  assert.match(workflow, /EMBED_MODEL_SHA256="[a-f0-9]{64}"/);
});

test("the local Qwen smoke tests loopback-only CPU inference under zero-spend policy", () => {
  assert.match(workflow, /127\.0\.0\.1/);
  assert.match(workflow, /--n-gpu-layers 0/);
  assert.match(workflow, /zeroSpend: true/);
  assert.match(workflow, /dataClass: "public"/);
  assert.match(workflow, /dataClass: "private"/);
  assert.match(workflow, /blocked-by-policy/);
  assert.match(workflow, /createLocalQwenProvider/);
  assert.match(workflow, /createLocalQwenEmbeddingProvider/);
  assert.match(workflow, /createEmbeddingBridge/);
  assert.match(workflow, /BRIGHTDESK_REQUIRE_NATIVE_ENGINE: "1"/);
  assert.doesNotMatch(workflow, /GEMINI_API_KEY|OPENAI_API_KEY|ANTHROPIC_API_KEY|BRIGHTDESK_PROJECT_TOKEN/);
  assert.doesNotMatch(workflow, /project-board-monitor|PROJECT4_APPLY/);
});

test("private model diagnostics and model files remain ephemeral", () => {
  assert.match(workflow, /RUNNER_TEMP/);
  assert.match(workflow, /rm -rf "\$MODEL_DIR"/);
  assert.match(workflow, /brightdesk-ai-local-\*\.log/);
  assert.doesNotMatch(workflow, /upload-artifact|actions\/upload-artifact/);
});
