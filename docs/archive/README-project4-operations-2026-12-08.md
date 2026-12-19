# Archived Brightdesk Assets README operations notes — 8 December 2026

> Historical snapshot retained for traceability. This is not the current status of Project #4, repository automation, product artwork or CI. Use the live workflow runs and current [Project #4 event delivery record](../PROJECT4_EVENT_DELIVERY.md) for current status.

## Project #4 validation runner

The owner-only workflow at `.github/workflows/brightdesk-project4-monitor.yml` uses free GitHub-hosted Linux runners. Feature-branch validation checks out pinned private source revisions with short-lived read-only access, verifies the exact commit SHAs, and runs focused regression suites. Private test names, paths and raw diagnostics stay on the temporary runner; public logs receive only aggregate counts and redacted failure identifiers.

The monitor decides whether a pull request may enter **In review** using the aggregate commit `StatusCheckRollup`: the reported commit SHA must equal the PR's current head SHA, the combined state must be `SUCCESS`, and every reported check-run and legacy status-context count must be `SUCCESS`. Skipped, neutral, queued, pending, cancelled, failed, missing or inconsistent evidence is not accepted. The portfolio GitHub App token reads repository contents, issues, pull requests and exact-head checks; individual check details are never queried.

The Project-board credential is supplied only to the monitor step running approved code on protected `main`. Assets PR #59 is merged: the existing protected-main monitor reconciles the existing board on an **every-10-minute schedule** (`*/10 * * * *`, Australia/Sydney); main pushes and feature-branch validations remain dry-run; manual dispatch defaults to dry-run and requires the owner to set `apply=true` on protected `main`. There is no `/project4 apply` comment trigger, no workflow self-reenable job and no Actions write permission. The existing 29-repository issue/PR/branch inventory and 50-operation cap remain in force; Priority values are not guessed. Brightdesk-AI PR #64 separately proposes review, commit, release, artifact and agent-activity collectors; its exact-head code tests pass, but the App's portfolio-wide Actions: read permission remains blocked.

## Project #4 board credential

The Project board is user-owned. The existing `BRIGHTDESK_PROJECT_TOKEN` is a classic personal access token with the `project` scope and is write-capable. It is exposed only to the final monitor step on protected `main`; feature-branch validation never receives it. The scheduled 10-minute runs can apply the bounded reconciliation; pushes remain dry-run; manual dispatch defaults to dry-run and requires explicit owner `apply=true`. The monitor also receives `GITHUB_TOKEN` with `Actions: read` scoped only to Brightdesk-Assets so it can find its own previous successful sweep; that token is passed only to the final main-branch monitor step. The GitHub App token remains read-only for repository contents, issues, pull requests and check rollups. The App's separate Actions: read permission across all 29 repositories is not granted, so PR #64's full workflow/artifact collector remains blocked. Token values and raw scope headers are never printed.

### Current protected-main status — 8 December 2026

Brightdesk-Assets PR [#54](https://github.com/conz20/Brightdesk-Assets/pull/54) merged the read-only safety boundary on 8 December. The subsequent bounded reconciliation change, PR [#59](https://github.com/conz20/Brightdesk-Assets/pull/59), merged on 8 December 2026 at 03:01:42 UTC as commit `a6a73089a6ec1c14785a9fe28c1f8ec929865d06`.

The single protected-main workflow is scheduled for **every 10 minutes** in Australia/Sydney (`*/10 * * * *`) and has these trigger rules:

- Scheduled runs on protected `main` run the capped 29-repository reconciliation.
- Main pushes and all feature-branch validation runs are dry-run only.
- Manual dispatch defaults to dry-run; a one-off write requires the owner to explicitly set `apply=true` on protected `main`.
- There is no issue-comment apply trigger, Actions: write permission or schedule self-reenable path.
- The 50-operation cap, fail-closed source-inventory checks, existing board-only target and no-guess Priority rule remain in force.

The 10-minute schedule is active on protected `main` following the merge of [Brightdesk-Assets PR #66](https://github.com/conz20/Brightdesk-Assets/pull/66). The first scheduled execution on the merged revision still needs to be observed. Do not claim board changes until GitHub records a successful scheduled run and the resulting report confirms completed mutations.

The latest successful protected-main execution is push-triggered [run #361](https://github.com/conz20/Brightdesk-Assets/actions/runs/47976010475), against exact Assets main `6e5b82c3e7fc91f20f7dc231216356beeec24d70`. It completed on GitHub-hosted Ubuntu in **dry-run** mode and reported:

- **29 repositories checked.**
- **495 open issues and pull requests.**
- **628 existing Project cards** and **47 missing cards**.
- **17 proposed changes**, representing **49 planned operations**.
- **31 deferred items**, **0 failed operations**, and **0 completed Project mutations**.
- **0 missing Workstream values**. The monitor reported **628 blank Priority values** and left them unchanged rather than guessing.

Run #361 was triggered by a push, so its zero mutations are expected and it is not proof of the new 10-minute scheduled write path. The earlier 7 December scheduled execution [#47734050894](https://github.com/conz20/Brightdesk-Assets/actions/runs/47734050894) completed 10 mutations across four reported changes on an earlier workflow revision. That is historical evidence only and does not grant permission for additional writes or justify rollback of later owner edits.

[PR #55](https://github.com/conz20/Brightdesk-Assets/pull/55) remains a draft proposal for additional read-only Actions evidence. It cannot complete the portfolio workflow-run/artifact inventory until the installed GitHub App has Actions: read across the 29 repositories; the current installation does not grant that permission. [PR #56](https://github.com/conz20/Brightdesk-Assets/pull/56) was closed unmerged as superseded by merged PR #59. The current default-branch reconciliation workflow is active; it is not a draft proposal.

### First live dry-run — 4 December 2026

The first protected-main run [47197495129](https://github.com/conz20/Brightdesk-Assets/actions/runs/47197495129) successfully minted the short-lived portfolio token, checked out the private monitor source, and started Node.js 26.14.0 and Brightdesk-AI's Node.js 24.22.2 runtime. The monitor then failed closed with a GitHub permission denial. Both token variables were injected; no Project #4 mutation occurred. A follow-up change requests only the read-only Checks and Commit statuses access required by the aggregate PR check rollup and improves the safe error category so the next dry-run can identify the exact denied operation.


## Project #4 event delivery

Brightdesk's existing Project #4 board receives minimal activity notifications from the exact 29-repository Brightdesk portfolio through the central protected-main monitor. The source publisher sends only the repository identity and activity category; the monitor independently reads current state before making board updates. The active 10-minute Australia/Sydney reconciliation remains the recovery path.

The central event publisher and receiver are deployed through [Brightdesk-Assets PR #69](https://github.com/conz20/Brightdesk-Assets/pull/69). The first source pilot, [Brightdesk-Pages PR #275](https://github.com/conz20/Brightdesk-Pages/pull/275), is also merged. The remaining 27 source-forwarder PRs are drafts. The workflows cover default-branch pushes, repository create/delete events, issues and comments, pull requests and reviews, check runs and suites, commit statuses, releases and completed workflows. Event payloads contain only the approved repository name, activity category and schema version.

**Activation status: NOT LIVE.** The first live Pages run [#49224332329](https://github.com/conz20/Brightdesk-Pages/actions/runs/49224332329) and later sender checks for Pages, Sheets and Planner showed that `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` was empty in the runner. [Brightdesk-Assets PR #88](https://github.com/conz20/Brightdesk-Assets/pull/88) now makes missing credentials fail visibly. The 27 non-Pages, non-Assets source PR branches are pinned to the hardened action; the Pages main pin update is in [PR #310](https://github.com/conz20/Brightdesk-Pages/pull/310), and the Assets self-forwarder pin update is in [PR #90](https://github.com/conz20/Brightdesk-Assets/pull/90). Both remain draft until the secret is available. Verify the exact repository Actions secret in [Brightdesk-Pages settings](https://github.com/conz20/Brightdesk-Pages/settings/secrets/actions), then confirm a 204 dispatch and matching protected-main Assets run before treating the pilot as live. The token must be limited to Contents: write on Brightdesk-Assets only; it is separate from the Project board token and read-only GitHub App credentials. See [Project #4 event delivery](docs/PROJECT4_EVENT_DELIVERY.md) for the design and least-privilege requirements.
