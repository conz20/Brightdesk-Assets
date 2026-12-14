# Project #4 event delivery

**Status as at 14 December 2026: implementation prepared for review; event delivery is NOT LIVE.**

Project #4 has one central receiver in the Brightdesk-Assets protected-main workflow. The receiver accepts the brightdesk_project4_source_activity repository-dispatch event, validates the owner, schema version, exact 29-repository allowlist and activity category, then runs the existing full reconciliation against the existing Project #4 board. The active ten-minute Australia/Sydney reconciliation remains the recovery path if an event notification is missed.

## Current implementation

The central publisher/action and receiver changes are in [Brightdesk-Assets PR #69](https://github.com/conz20/Brightdesk-Assets/pull/69). Each of the other 28 Brightdesk repositories has one canonical draft source-forwarder PR. These changes are on review branches only; none of the 29 implementation PRs has been merged into main.

| Brightdesk repository | Canonical PR |
| --- | ---: |
| Brightdesk-suite | [#184](https://github.com/conz20/Brightdesk-suite/pull/184) |
| Brightdesk-Pages | [#275](https://github.com/conz20/Brightdesk-Pages/pull/275) |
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

The central Assets PR is on current main history at exact head 7d6c5ee5cff8ad11fd3804dea700855736b049cb. The latest exact-head checks both passed:
- [Assets quality run #49220082565](https://github.com/conz20/Brightdesk-Assets/actions/runs/49220082565): passed actionlint, the Assets Node regression suite, asset manifest validation, schema validation and the Project #4 workflow safety tests.
- [Central event-forwarder run #49220082617](https://github.com/conz20/Brightdesk-Assets/actions/runs/49220082617): passed.

Across the 28 source repositories, 13 latest exact-head event-forwarder checks completed successfully. The other 15 failed before runner assignment. Each of those 15 jobs was retried once; the second attempts again returned runner_id 0 and zero job steps. These outcomes do not show a failed assertion in the sender code because the jobs did not reach a runner. Separate application or repository quality checks must still be assessed independently—for example, the Suite PR's forwarder check passed while its application test workflows failed. The source PRs remain drafts and are not declared merge-ready.

## Activation order

1. Review and merge Brightdesk-Assets PR #69 first, after the owner confirms the central change.
2. Read the merged Assets action commit SHA and update all 28 source PR pins to that exact immutable revision.
3. Configure BRIGHTDESK_PROJECT4_DISPATCH_TOKEN as an Actions secret in all 29 approved Brightdesk repositories.
4. Re-run and pass the required exact-head checks for each source PR.
5. Merge source forwarders only after their own checks pass.
6. Observe real event notifications from multiple source repositories reaching the protected-main Assets receiver, and confirm a successful full reconciliation.

Event forwarding is not live for a repository until its workflow has been merged, the owner secret is configured and a real event is observed reaching the central receiver. The existing ten-minute full-portfolio reconciliation remains active as the fallback. No self-hosted runner, always-on server, paid compute, customer product dependency, automatic merge or automatic release is introduced.
