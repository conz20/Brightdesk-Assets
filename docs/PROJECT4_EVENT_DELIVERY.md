# Project #4 event delivery

**Current status — 19 December 2026: NOT LIVE.** The central receiver is deployed and the Brightdesk-Pages source-forwarder pilot is merged, but event delivery remains blocked by the missing owner-configured `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN`. The latest confirmed Assets `repository_dispatch` run is [#49162002205](https://github.com/conz20/Brightdesk-Assets/actions/runs/49162002205), created on 13 December 2026. The 19 December Assets self-forwarder run [#50486593943](https://github.com/conz20/Brightdesk-Assets/actions/runs/50486593943) used the previous, non-fail-closed action pin and skipped with a warning. After PR #93 merged the hardened pin `b1c2dc72d5dd7fd6f25a34eb6157cdaa162dcf5e`, the follow-on run [#50490388061](https://github.com/conz20/Brightdesk-Assets/actions/runs/50490388061) downloaded that exact revision and failed closed on the empty secret with the explicit missing-secret error. This confirms the silent-skip gap is closed; it does not mean delivery is live. No sender run should be treated as successful delivery without a 204 response and a matching protected-main Assets `repository_dispatch` run.

**Current PR snapshot — 19 December 2026:** Brightdesk-Pages PR #275 is merged; all 27 other canonical source-forwarder PRs remain open drafts. The Brightdesk-Assets self-forwarder now pins the hardened action revision through merged PR #93. Brightdesk-Pages PR #310 remains a draft self-forwarder pin update. The 29-repository rollout must not be described as live until a source run reports a successful 204 dispatch and a matching protected-main Assets `repository_dispatch` run is observed.

Project #4 has one central receiver in the Brightdesk-Assets protected-main workflow. The receiver accepts the brightdesk_project4_source_activity repository-dispatch event, validates the owner, schema version, exact 29-repository allowlist and activity category, then runs the existing full reconciliation against the existing Project #4 board. The active ten-minute Australia/Sydney reconciliation remains the recovery path if an event notification is missed.

## Current implementation

The central publisher/action and receiver change is merged through [Brightdesk-Assets PR #69](https://github.com/conz20/Brightdesk-Assets/pull/69). The first source-forwarder pilot is merged through [Brightdesk-Pages PR #275](https://github.com/conz20/Brightdesk-Pages/pull/275). The remaining 27 source repositories each have one canonical draft source-forwarder PR. Only those reviewed branches are pending; do not treat the full 29-repository rollout as live.

| Brightdesk repository | Canonical PR |
| --- | ---: |
| Brightdesk-suite | [#184](https://github.com/conz20/Brightdesk-suite/pull/184) |
| Brightdesk-Pages | [#275 — merged](https://github.com/conz20/Brightdesk-Pages/pull/275) |
| Brightdesk-Sheets | [#76](https://github.com/conz20/Brightdesk-Sheets/pull/76) |
| Brightdesk-Decks | [#73](https://github.com/conz20/Brightdesk-Decks/pull/73) |
| Brightdesk-Notes | [#60](https://github.com/conz20/Brightdesk-Notes/pull/60) |
| Brightdesk-Database | [#65](https://github.com/conz20/Brightdesk-Database/pull/65) |
| Brightdesk-Forms | [#64](https://github.com/conz20/Brightdesk-Forms/pull/64) |
| Brightdesk-AI | [#77](https://github.com/conz20/Brightdesk-AI/pull/77) |
| Brightdesk-Lists | [#40](https://github.com/conz20/Brightdesk-Lists/pull/40) |
| Brightdesk-Planner | [#46](https://github.com/conz20/Brightdesk-Planner/pull/46) |
| Brightdesk-To-Do | [#45](https://github.com/conz20/Brightdesk-To-Do/pull/45) |
| Brightdesk-Workspace | [#45](https://github.com/conz20/Brightdesk-Workspace/pull/45) |
| Brightdesk-Fonts | [#15](https://github.com/conz20/Brightdesk-Fonts/pull/15) |
| Brightdesk-Localization | [#18](https://github.com/conz20/Brightdesk-Localization/pull/18) |
| Brightdesk-Engine | [#23](https://github.com/conz20/Brightdesk-Engine/pull/23) |
| Brightdesk-Design-System | [#30](https://github.com/conz20/Brightdesk-Design-System/pull/30) |
| Brightdesk-Common-Libs | [#22](https://github.com/conz20/Brightdesk-Common-Libs/pull/22) |
| Brightdesk-Common-Actions | [#17](https://github.com/conz20/Brightdesk-Common-Actions/pull/17) |
| Brightdesk-Developer-Tools | [#24](https://github.com/conz20/Brightdesk-Developer-Tools/pull/24) |
| Brightdesk-Extensions | [#14](https://github.com/conz20/Brightdesk-Extensions/pull/14) |
| Brightdesk-Wiki | [#18](https://github.com/conz20/Brightdesk-Wiki/pull/18) |
| Brightdesk-Release-Tools | [#15](https://github.com/conz20/Brightdesk-Release-Tools/pull/15) |
| Brightdesk-Services | [#13](https://github.com/conz20/Brightdesk-Services/pull/13) |
| Brightdesk-Type-Preview | [#14](https://github.com/conz20/Brightdesk-Type-Preview/pull/14) |
| Brightdesk-Printing | [#13](https://github.com/conz20/Brightdesk-Printing/pull/13) |
| Brightdesk-Voice | [#50](https://github.com/conz20/Brightdesk-Voice/pull/50) |
| Brightdesk-Archives | [#50](https://github.com/conz20/Brightdesk-Archives/pull/50) |
| Brightdesk-Resource-Delivery | [#10](https://github.com/conz20/Brightdesk-Resource-Delivery/pull/10) |

The 27 older draft forwarder PRs that used an earlier action revision were closed as superseded by these canonical PRs. They were not merged.

## Events forwarded

The source workflow uses the following event categories:

- Default-branch pushes to main. It does not run the sender code from arbitrary feature-branch push commits.
- Branch and tag creation or deletion.
- Issue lifecycle events and issue comments.
- Pull-request lifecycle events, including open, edit, close, reopen and synchronization.
- Pull-request review submissions, edits, dismissals and review comments.
- Check-run and completed check-suite changes.
- Commit status changes.
- Release publication and updates.
- Completed workflow runs from any workflow name.

For workflow completion, the source workflow uses the supported workflow_run workflows glob filter with the wildcard pattern "*", and listens for completed runs. Its job condition explicitly excludes the event-forwarder workflow and the central Project #4 monitor to avoid recursive notifications. GitHub documents glob patterns for the workflow_run workflows filter in [Workflow syntax for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onworkflow_runworkflows).

The default-branch-only push trigger is deliberate. Feature-branch work is signalled through pull-request, check/status and completed-workflow events, while the central ten-minute scan remains the recovery path.

## Payload and least-privilege boundaries

The source publisher sends only three payload fields: schema_version, repository and activity. It does not send issue titles or bodies, pull-request descriptions, commit messages, file paths, comments, check output, artifacts, source code or customer content.

The source workflows:
- Run on GitHub-hosted ubuntu-latest runners.
- Use read-only GITHUB_TOKEN permissions for their source repository.
- Do not check out or execute pull-request source code.
- Do not use pull_request_target.
- Use the separate BRIGHTDESK_PROJECT4_DISPATCH_TOKEN only to dispatch to Brightdesk-Assets.

The central receiver independently validates the source owner, exact 29-repository allowlist, schema version and activity category, then re-reads current repository state. It does not treat the event payload as an instruction to create or update a board card. The Project-board token remains exclusively in the protected-main monitor path and is never passed to source workflows.

## Owner-side one-time credential setup

Each of the 29 Brightdesk repositories needs an Actions secret named **BRIGHTDESK_PROJECT4_DISPATCH_TOKEN**.

The secret value must be a fine-grained personal access token owned by conz20, configured with:
- Resource owner: conz20.
- Repository access: only Brightdesk-Assets.
- Repository permission: Contents: read and write.
- No access to the other 28 repositories and no additional write permissions.

The token is used only to send the repository-dispatch notification to Brightdesk-Assets. It cannot read or change the source repository, and it cannot modify Project #4 directly. It is separate from BRIGHTDESK_PROJECT_TOKEN, GITHUB_TOKEN and the read-only Brightdesk GitHub App credentials.

Add the same token value as the repository Actions secret in all 29 approved Brightdesk repositories. Do not put the value in chat, a source file, a repository variable, a workflow input, a public log or a commit.

This is an owner-managed GitHub settings action. The connected repository tools used for this work cannot create, read or verify Actions secret values, so I have not claimed that the secret has been set.

## Validation status — 14 December 2026

The central Assets implementation is merged into protected `main` at `80cd74cedfce26ae9ee532878ae6e183119a62d2`. The workflow is active on the default branch:
- [Assets quality push run #49224848612](https://github.com/conz20/Brightdesk-Assets/actions/runs/49224848612): passed on the hardened main revision.
- [Assets event-forwarder workflow_run #49224885782](https://github.com/conz20/Brightdesk-Assets/actions/runs/49224885782): passed.

Before the hardened action revision was deployed, 13 of 28 source-forwarder checks passed and 15 failed before runner assignment; each of those 15 was retried once and again returned runner ID 0 with zero job steps. Those earlier failures did not execute sender assertions. After the 27 non-Pages, non-Assets source PR branches were repinned to the fail-closed revision, all 27 latest event-forwarder run conclusions are failures. Direct logs from Brightdesk-Pages, Brightdesk-Sheets and Brightdesk-Planner show an empty dispatch-token input; the remaining source failures must be separated into credential and runner causes from their own job logs. Independent application/repository CI failures remain separate. The 27 PRs are still drafts; the Pages and Assets action-pin updates are separately tracked in PRs #310 and #90.

## First live pilot result — 14 December 2026

Brightdesk-Pages PR [#275](https://github.com/conz20/Brightdesk-Pages/pull/275) passed the repository's three required branch-rule checks and was merged at `96c22464cf71db198cf7fb2c5c00dcca0fc8d5d9`. Its first protected-main sender run is [#49224332329](https://github.com/conz20/Brightdesk-Pages/actions/runs/49224332329).

The run's GitHub Actions job log shows `PROJECT4_DISPATCH_TOKEN` was empty. The pre-hardening action emitted: “Project #4 event forwarding is not active because its owner-configured dispatch secret is missing.” It therefore did not send a repository_dispatch. No new corresponding repository_dispatch run appeared in Brightdesk-Assets. Subsequent hardened sender runs also confirmed an empty token in Brightdesk-Pages PR #310 run [#49225237837](https://github.com/conz20/Brightdesk-Pages/actions/runs/49225237837), Brightdesk-Sheets run [#49224965716](https://github.com/conz20/Brightdesk-Sheets/actions/runs/49224965716), and Brightdesk-Planner run [#49225017441](https://github.com/conz20/Brightdesk-Planner/actions/runs/49225017441). The Assets self-forwarder likewise reported an empty token in run [#49225485494](https://github.com/conz20/Brightdesk-Assets/actions/runs/49225485494) while still pinned to the old action. At least these four repositories do not currently expose the exact `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` secret to the workflow. The connection cannot read secret values directly, so each remaining repository must be verified by a real sender run.

The missing-secret behavior is fail-closed in the hardened action merged through [Brightdesk-Assets PR #88](https://github.com/conz20/Brightdesk-Assets/pull/88), at revision `b1c2dc72d5dd7fd6f25a34eb6157cdaa162dcf5e`. The regression suite verifies that an empty token stops before any network request. The 27 non-Pages, non-Assets source PR branches pin this hardened revision. On 19 December, an audit found that the Assets workflow still referenced the older `35b80201bb082694016ce6fa0eb413b9df874e58` action revision, whose empty-token behavior only warned and skipped. That mismatch is corrected by [Brightdesk-Assets PR #93](https://github.com/conz20/Brightdesk-Assets/pull/93), which updates the workflow pin and its regression assertion. The Pages main-branch pin update remains proposed in [Brightdesk-Pages PR #310](https://github.com/conz20/Brightdesk-Pages/pull/310). The GitHub connection cannot read or inspect secret values; validation must use an actual delivery after the owner corrects the secret configuration.

## Activation order

1. The central Assets receiver is already merged and active on protected `main`.
2. Verify that `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` exists as a **repository Actions secret** in Brightdesk-Pages, with the exact spelling and a non-empty value. The first live run proves the Pages job did not receive it. Check [Brightdesk-Pages Actions secrets](https://github.com/conz20/Brightdesk-Pages/settings/secrets/actions); use a repository secret or an organisation secret whose repository access includes Pages, not an Actions variable or an environment secret that the workflow does not select.
3. After Pages receives the secret, observe a real event completing a 204 repository-dispatch request and a corresponding protected-main Assets repository_dispatch run. Do not infer delivery from a green sender run alone.
4. Confirm the same secret is available in the other 28 approved Brightdesk repositories.
5. The 27 remaining source PR branches and the Assets self-forwarder pin the merged fail-closed action revision `b1c2dc72d5dd7fd6f25a34eb6157cdaa162dcf5e`; the Pages main-branch pin is proposed in PR #310.
6. Re-run and pass the required exact-head checks for each source PR. The 15 runner-allocation failures must be resolved before merging those PRs.
7. Merge source forwarders only after their own checks pass.
8. Observe notifications from multiple source repositories reaching the protected-main Assets receiver, and confirm a successful full reconciliation.

Event forwarding is not live for a repository until its workflow has been merged, the owner secret is available, and a real event is observed reaching the central receiver. The existing ten-minute full-portfolio reconciliation remains the recovery path. No self-hosted runner, always-on server, paid compute, customer product dependency, automatic merge or automatic release is introduced.
