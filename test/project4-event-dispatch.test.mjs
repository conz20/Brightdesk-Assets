import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const EXPECTED_BRIGHTDESK_REPOSITORIES = [
  "conz20/Brightdesk-suite",
  "conz20/Brightdesk-Pages",
  "conz20/Brightdesk-Sheets",
  "conz20/Brightdesk-Decks",
  "conz20/Brightdesk-Notes",
  "conz20/Brightdesk-Database",
  "conz20/Brightdesk-Forms",
  "conz20/Brightdesk-AI",
  "conz20/Brightdesk-Lists",
  "conz20/Brightdesk-Planner",
  "conz20/Brightdesk-To-Do",
  "conz20/Brightdesk-Workspace",
  "conz20/Brightdesk-Fonts",
  "conz20/Brightdesk-Localization",
  "conz20/Brightdesk-Engine",
  "conz20/Brightdesk-Design-System",
  "conz20/Brightdesk-Common-Libs",
  "conz20/Brightdesk-Common-Actions",
  "conz20/Brightdesk-Developer-Tools",
  "conz20/Brightdesk-Extensions",
  "conz20/Brightdesk-Wiki",
  "conz20/Brightdesk-Release-Tools",
  "conz20/Brightdesk-Services",
  "conz20/Brightdesk-Type-Preview",
  "conz20/Brightdesk-Assets",
  "conz20/Brightdesk-Printing",
  "conz20/Brightdesk-Voice",
  "conz20/Brightdesk-Archives",
  "conz20/Brightdesk-Resource-Delivery"
];

import {
  PROJECT4_ALLOWED_REPOSITORIES,
  PROJECT4_ALLOWED_ACTIVITIES,
  buildProject4DispatchPayload,
  dispatchProject4SourceActivity
} from "../.github/actions/project4-event-dispatch/dispatch.mjs";

test("Project #4 event sender uses the exact 29-repository Brightdesk allowlist", () => {
  assert.equal(PROJECT4_ALLOWED_REPOSITORIES.length, 29);
  assert.equal(new Set(PROJECT4_ALLOWED_REPOSITORIES).size, 29);
  assert.deepEqual([...PROJECT4_ALLOWED_REPOSITORIES].sort(), [...EXPECTED_BRIGHTDESK_REPOSITORIES].sort());
});

test("Project #4 event sender accepts all approved source activity categories", () => {
  assert.deepEqual(PROJECT4_ALLOWED_ACTIVITIES, [
    "push",
    "create",
    "delete",
    "issues",
    "issue_comment",
    "pull_request",
    "pull_request_review",
    "pull_request_review_comment",
    "check_run",
    "check_suite",
    "status",
    "release",
    "workflow_run"
  ]);
});

test("Project #4 dispatch payload contains only the source identity and activity category", () => {
  assert.deepEqual(
    buildProject4DispatchPayload({
      repository: "conz20/Brightdesk-Voice",
      activity: "pull_request"
    }),
    {
      event_type: "brightdesk_project4_source_activity",
      client_payload: {
        schema_version: 1,
        repository: "conz20/Brightdesk-Voice",
        activity: "pull_request"
      }
    }
  );
});

test("Project #4 event sender refuses repositories outside the approved 29-repository portfolio", () => {
  assert.throws(
    () => buildProject4DispatchPayload({
      repository: "conz20/Unrelated-Repository",
      activity: "push"
    }),
    /not approved/
  );
});

test("Project #4 event sender refuses unsupported activity names before making a network request", async () => {
  let calls = 0;
  await assert.rejects(
    dispatchProject4SourceActivity({
      token: "test-token",
      repository: "conz20/Brightdesk-Voice",
      activity: "workflow_dispatch",
      fetchImpl: async () => {
        calls += 1;
        return { status: 204 };
      }
    }),
    /not approved/
  );
  assert.equal(calls, 0);
});

test("missing event-dispatch credentials fail closed without attempting a network request", async () => {
  let calls = 0;
  await assert.rejects(
    dispatchProject4SourceActivity({
      token: "",
      repository: "conz20/Brightdesk-Voice",
      activity: "push",
      fetchImpl: async () => {
        calls += 1;
        return { status: 204 };
      }
    }),
    /requires the owner-configured BRIGHTDESK_PROJECT4_DISPATCH_TOKEN secret/
  );
  assert.equal(calls, 0);
});

test("Project #4 event sender posts to Brightdesk-Assets with only the minimal dispatch payload", async () => {
  let captured;
  const result = await dispatchProject4SourceActivity({
    token: "test-token",
    repository: "conz20/Brightdesk-Voice",
    activity: "check_suite",
    fetchImpl: async (url, options) => {
      captured = { url, options };
      return { status: 204 };
    }
  });

  assert.deepEqual(result, { status: "sent" });
  assert.equal(captured.url, "https://api.github.com/repos/conz20/Brightdesk-Assets/dispatches");
  assert.equal(captured.options.method, "POST");
  assert.equal(captured.options.headers.authorization, "Bearer test-token");
  assert.equal(captured.options.headers.accept, "application/vnd.github+json");
  assert.equal(captured.options.headers["x-github-api-version"], "2022-11-28");
  assert.deepEqual(JSON.parse(captured.options.body), {
    event_type: "brightdesk_project4_source_activity",
    client_payload: {
      schema_version: 1,
      repository: "conz20/Brightdesk-Voice",
      activity: "check_suite"
    }
  });
  assert.doesNotMatch(captured.options.body, /private issue body|pull request description|token value/i);
});

test("HTTP failures are safe and do not disclose response bodies or credentials", async () => {
  await assert.rejects(
    dispatchProject4SourceActivity({
      token: "do-not-print-this-token",
      repository: "conz20/Brightdesk-Voice",
      activity: "push",
      fetchImpl: async () => ({
        status: 403,
        text: async () => "private response body containing do-not-print-this-token"
      })
    }),
    (error) => {
      assert.match(error.message, /HTTP 403/);
      assert.doesNotMatch(error.message, /do-not-print-this-token|private response body/);
      return true;
    }
  );
});

test("the public composite action passes only the dispatch credential and minimal source metadata", async () => {
  const action = await readFile(
    new URL("../.github/actions/project4-event-dispatch/action.yml", import.meta.url),
    "utf8"
  );
  assert.match(action, /using:\s*composite/);
  assert.match(action, /token:/);
  assert.match(action, /source_repository:/);
  assert.match(action, /source_activity:/);
  assert.match(action, /PROJECT4_DISPATCH_TOKEN:/);
  assert.match(action, /PROJECT4_SOURCE_REPOSITORY:/);
  assert.match(action, /PROJECT4_SOURCE_ACTIVITY:/);
  assert.doesNotMatch(action, /BRIGHTDESK_PROJECT_TOKEN|GITHUB_TOKEN/);
});

test("the central receiver retains workflow_run support for validated workflow completion notifications", async () => {
  const workflow = await readFile(
    new URL("../.github/workflows/brightdesk-project4-monitor.yml", import.meta.url),
    "utf8"
  );
  const activityAllowlist = workflow.match(/contains\(fromJSON\('([^']+)'\), github\.event\.client_payload\.activity\)/);
  assert.ok(activityAllowlist);
  assert.ok(JSON.parse(activityAllowlist[1]).includes("workflow_run"), "receiver may accept a future authorised workflow_run publisher");
});


test("the Assets self-forwarder uses only its repository-scoped GITHUB_TOKEN and skips fork PR code", async () => {
  const workflow = await readFile(
    new URL("../.github/workflows/brightdesk-project4-event-forwarder.yml", import.meta.url),
    "utf8"
  );
  const job = workflow.match(/  forward:\n([\s\S]*?)(?=\n  [A-Za-z0-9_-]+:\n|$)/)?.[1] || "";
  assert.match(job, /permissions:\s*\n\s+contents:\s*write/);
  assert.match(job, /token:\s*\$\{\{\s*github\.token\s*\}\}/);
  assert.match(job, /github\.event_name != 'pull_request' \|\| github\.event\.pull_request\.head\.repo\.full_name == github\.repository/);
  assert.match(job, /github\.event_name != 'pull_request_review' \|\| github\.event\.pull_request\.head\.repo\.full_name == github\.repository/);
  assert.match(job, /github\.event_name != 'pull_request_review_comment' \|\| github\.event\.pull_request\.head\.repo\.full_name == github\.repository/);
  assert.doesNotMatch(job, /secrets\./);
  assert.doesNotMatch(job, /BRIGHTDESK_PROJECT_TOKEN/);
});

test("the source event-forwarder covers repository activity without PR-target or recursive workflow triggers", async () => {
  const workflow = await readFile(
    new URL("../.github/workflows/brightdesk-project4-event-forwarder.yml", import.meta.url),
    "utf8"
  );
  const pushBlock = workflow.match(/  push:\n([\s\S]*?)(?=\n  [a-z_]+:|\npermissions:)/)?.[1] || "";
  assert.match(pushBlock, /branches:\s*\n\s+-\s+main/);
  assert.match(workflow, /  pull_request:\s*\n\s+types:/);
  assert.match(workflow, /^  workflow_run:/m);
  assert.match(workflow, /This trigger is documented by GitHub/);
  assert.match(workflow, /  check_run:\s*\n\s+types:/);
  assert.match(workflow, /  check_suite:\s*\n\s+types:\s*\[completed\]/);
  assert.match(workflow, /  workflow_run:[\s\S]*?workflows:\s*\["\*"\][\s\S]*?types:\s*\[completed\]/);
  assert.doesNotMatch(workflow, /^  pull_request_target:/m);
  assert.doesNotMatch(workflow, /actions:\s*write|contents:\s*write/);
  assert.match(workflow, /permissions:\s*\n\s+contents:\s*write/);
  assert.match(workflow, /token:\s*\$\{\{\s*github\.token\s*\}\}/);
  assert.doesNotMatch(workflow, /BRIGHTDESK_PROJECT4_DISPATCH_TOKEN|BRIGHTDESK_PROJECT_TOKEN/);
  assert.doesNotMatch(workflow, /issues:\s*write|pull-requests:\s*write|actions:\s*write/);
  assert.match(workflow, /project4-event-dispatch@b1c2dc72d5dd7fd6f25a34eb6157cdaa162dcf5e/);
  assert.doesNotMatch(workflow, /github\.event\.workflow\.name/);
  assert.match(workflow, /github\.event_name != 'push' \|\| github\.ref == 'refs\/heads\/main'/);
  assert.match(workflow, /github\.event_name != 'workflow_run'/);
  assert.match(workflow, /Brightdesk Project #4 event forwarding/);
  assert.match(workflow, /group: brightdesk-project4-event-\$\{\{ github\.repository \}\}/);
  assert.match(workflow, /cancel-in-progress: true/);
  const quality = await readFile(
    new URL("../.github/workflows/quality.yml", import.meta.url),
    "utf8"
  );
  assert.match(quality, /-ignore 'no workflow is configured for "workflow_run" event'/);
});
