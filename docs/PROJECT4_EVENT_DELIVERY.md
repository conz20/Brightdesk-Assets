# Project #4 event delivery

**Status as at 14 December 2026: the central receiver is deployed and the Brightdesk-Pages pilot is merged; live delivery remains BLOCKED because the Pages Actions secret was unavailable to the workflow.**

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
- [Assets quality push run #49224056514](https://github.com/conz20/Brightdesk-Assets/actions/runs/49224056514): passed.
- [Assets event-forwarder workflow_run #49224096446](https://github.com/conz20/Brightdesk-Assets/actions/runs/49224096446): passed.

Across the 28 source repositories, 13 exact-head forwarder checks passed. The other 15 failed before runner assignment; each was retried once and again returned runner ID 0 with zero job steps. These failures did not execute sender assertions. Separate application or repository quality checks must be handled independently. Brightdesk-Pages is now merged as the first source pilot; the remaining 27 source PRs are still drafts.

## First live pilot result — 14 December 2026

Brightdesk-Pages PR [#275](https://github.com/conz20/Brightdesk-Pages/pull/275) passed the repository's three required branch-rule checks and was merged at `96c22464cf71db198cf7fb2c5c00dcca0fc8d5d9`. Its first protected-main sender run is [#49224332329](https://github.com/conz20/Brightdesk-Pages/actions/runs/49224332329).

The run's GitHub Actions job log shows `PROJECT4_DISPATCH_TOKEN` was empty. The action emitted: “Project #4 event forwarding is not active because its owner-configured dispatch secret is missing.” It therefore did not send a repository_dispatch. No new corresponding repository_dispatch run appeared in Brightdesk-Assets. This is direct evidence that the exact `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` Actions secret is not available to the Pages workflow, even though a green run was reported.

The current action's missing-secret branch currently reports a warning and exits successfully. A follow-up hardening change is being prepared so missing credentials fail visibly instead of producing a green-but-not-delivered run. The GitHub connection cannot read or inspect secret values; validation must use an actual delivery after the owner corrects the secret configuration.

## Activation order

1. The central Assets receiver is already merged and active on protected `main`.
2. Verify that `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` exists as a **repository Actions secret** in Brightdesk-Pages, with the exact spelling and a non-empty value. The first live run proves the Pages job did not receive it. Check [Brightdesk-Pages Actions secrets](https://github.com/conz20/Brightdesk-Pages/settings/secrets/actions); use a repository secret or an organisation secret whose repository access includes Pages, not an Actions variable or an environment secret that the workflow does not select.
3. After Pages receives the secret, observe a real event completing a 204 repository-dispatch request and a corresponding protected-main Assets repository_dispatch run. Do not infer delivery from a green sender run alone.
4. Confirm the same secret is available in the other 28 approved Brightdesk repositories.
5. Update all source pins to the final merged Assets action revision after the fail-closed action hardening is merged.
6. Re-run and pass the required exact-head checks for each source PR. The 15 runner-allocation failures must be resolved before merging those PRs.
7. Merge source forwarders only after their own checks pass.
8. Observe notifications from multiple source repositories reaching the protected-main Assets receiver, and confirm a successful full reconciliation.

Event forwarding is not live for a repository until its workflow has been merged, the owner secret is available, and a real event is observed reaching the central receiver. The existing ten-minute full-portfolio reconciliation remains the recovery path. No self-hosted runner, always-on server, paid compute, customer product dependency, automatic merge or automatic release is introduced.
