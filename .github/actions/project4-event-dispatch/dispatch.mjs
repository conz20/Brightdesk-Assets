import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const PROJECT4_EVENT_TYPE = "brightdesk_project4_source_activity";
export const PROJECT4_ALLOWED_REPOSITORIES = Object.freeze([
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
]);

export const PROJECT4_ALLOWED_ACTIVITIES = Object.freeze([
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

const DISPATCH_URL = "https://api.github.com/repos/conz20/Brightdesk-Assets/dispatches";

export function buildProject4DispatchPayload({ repository, activity } = {}) {
  if (typeof repository !== "string" || !PROJECT4_ALLOWED_REPOSITORIES.includes(repository)) {
    throw new TypeError("Project #4 event source repository is not approved.");
  }
  if (typeof activity !== "string" || !PROJECT4_ALLOWED_ACTIVITIES.includes(activity)) {
    throw new TypeError("Project #4 source activity is not approved.");
  }

  // Do not forward issue text, pull-request bodies, commit messages, file paths or check output.
  return {
    event_type: PROJECT4_EVENT_TYPE,
    client_payload: {
      schema_version: 1,
      repository,
      activity
    }
  };
}

export async function dispatchProject4SourceActivity({
  token,
  repository,
  activity,
  fetchImpl = fetch
} = {}) {
  if (typeof token !== "string" || token.trim().length === 0) {
    throw new Error("Project #4 event dispatch requires the owner-configured BRIGHTDESK_PROJECT4_DISPATCH_TOKEN secret.");
  }
  if (typeof fetchImpl !== "function") {
    throw new TypeError("Project #4 event sender requires a fetch implementation.");
  }

  const payload = buildProject4DispatchPayload({ repository, activity });
  let response;
  try {
    response = await fetchImpl(DISPATCH_URL, {
      method: "POST",
      headers: {
        accept: "application/vnd.github+json",
        authorization: "Bearer " + token.trim(),
        "content-type": "application/json",
        "x-github-api-version": "2022-11-28"
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000)
    });
  } catch {
    // Never expose request errors because some libraries include request headers in them.
    throw new Error("Project #4 event dispatch failed due to a network error.");
  }

  if (!response || response.status !== 204) {
    const status = Number.isInteger(response?.status) ? response.status : "unknown";
    throw new Error("Project #4 event dispatch failed with HTTP " + status + ".");
  }

  return { status: "sent" };
}

async function runFromEnvironment() {
  const result = await dispatchProject4SourceActivity({
    token: process.env.PROJECT4_DISPATCH_TOKEN,
    repository: process.env.PROJECT4_SOURCE_REPOSITORY,
    activity: process.env.PROJECT4_SOURCE_ACTIVITY
  });

  if (result.status === "skipped") {
    console.warn("::warning::Project #4 event forwarding is not active because its owner-configured dispatch secret is missing.");
    return;
  }

  console.log("Project #4 activity notification delivered.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  runFromEnvironment().catch((error) => {
    console.error(error instanceof Error ? error.message : "Project #4 event dispatch failed.");
    process.exitCode = 1;
  });
}
