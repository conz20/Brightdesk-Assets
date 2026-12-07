import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const PROJECT4_SCHEDULE_WORKFLOW = "brightdesk-project4-monitor.yml";
const EXPECTED_REPOSITORY = "conz20/Brightdesk-Assets";
const API_BASE = "https://api.github.com";

export async function enableProject4Workflow({
  token = process.env.GITHUB_TOKEN,
  repository = process.env.GITHUB_REPOSITORY,
  fetchImpl = fetch
} = {}) {
  if (typeof token !== "string" || !token.trim()) {
    throw new Error("GitHub Actions token is required");
  }
  if (repository !== EXPECTED_REPOSITORY) {
    throw new Error("Schedule keepalive only supports conz20/Brightdesk-Assets");
  }
  if (typeof fetchImpl !== "function") {
    throw new TypeError("fetchImpl must be a function");
  }

  const url = API_BASE + "/repos/" + EXPECTED_REPOSITORY +
    "/actions/workflows/" + PROJECT4_SCHEDULE_WORKFLOW + "/enable";
  const response = await fetchImpl(url, {
    method: "PUT",
    headers: {
      accept: "application/vnd.github+json",
      authorization: "Bearer " + token,
      "x-github-api-version": "2022-11-28",
      "user-agent": "Brightdesk-Project4-schedule-keepalive"
    }
  });

  if (response.status !== 204) {
    throw new Error("GitHub rejected the Project #4 schedule keepalive (HTTP " + response.status + ")");
  }

  return { enabled: true };
}

async function main() {
  await enableProject4Workflow();
  console.log("The existing Project #4 daily workflow is enabled.");
}

export function isMainEntryPoint(moduleUrl, entryPath) {
  return typeof entryPath === "string" && moduleUrl === pathToFileURL(resolve(entryPath)).href;
}

if (isMainEntryPoint(import.meta.url, process.argv[1])) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : "Project #4 schedule keepalive failed.");
    process.exitCode = 1;
  });
}
