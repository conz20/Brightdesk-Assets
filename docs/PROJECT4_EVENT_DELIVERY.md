# Project #4 event delivery

**Status: the 10-minute full-portfolio reconciliation is active on protected `main`. Optional event-driven notifications are still awaiting source-repository rollout and owner-side secret setup.**

Project #4 has one central receiver in [Brightdesk-Assets](../.github/workflows/brightdesk-project4-monitor.yml). The receiver was merged to protected `main` in PR [#65](https://github.com/conz20/Brightdesk-Assets/pull/65). It accepts the `brightdesk_project4_source_activity` event, validates the owner, schema version, exact 29-repository allowlist and activity category, and then runs the existing full reconciliation on protected `main`.

After [Brightdesk-Assets PR #66](https://github.com/conz20/Brightdesk-Assets/pull/66) merged on 11 December 2026, the protected `main` workflow runs its full reconciliation **every 10 minutes** (minutes :00, :10, :20, :30, :40 and :50 in Australia/Sydney), using the same central monitor and existing board. The schedule is active; the first scheduled execution on the merged revision must still be observed before claiming a successful scheduled run. The scheduled reconciliation checks current state across all 29 approved repositories; minimal source-event notifications can trigger an additional reconciliation once their sender workflows and owner secrets are activated. GitHub scheduled runs are best-effort and can be delayed during platform load.

## Events forwarded

The source-repository publisher is designed to forward the following event categories. It uses check-run and commit-status events rather than subscribing to workflow completion names, which vary between repositories.

- Pushes and commits across branches.
- Branch and tag creation or deletion.
- Issue creation, edits, assignment, labels, closing and reopening.
- Issue and pull-request comments.
- Pull-request creation, edits, draft/ready transitions, synchronization and closure.
- Pull-request review decisions and review comments.
- Check-run and commit-status changes.
- Release changes.
- 

The sender sends only three fields in the event payload: `schema_version`, `repository`, and `activity`. It does not send issue titles or bodies, PR descriptions, commit messages, file paths, comments, check output, artifacts, source code or tokens.

The Assets receiver uses the event only as a signal to re-read current state from the complete 29-repository portfolio. It does not apply the supplied payload as a board change. Duplicate or burst events can therefore be coalesced by the existing central concurrency group; the next full-state reconciliation sees all current work.

## Owner-side one-time credential setup

Each source repository needs an Actions secret named:

```text
BRIGHTDESK_PROJECT4_DISPATCH_TOKEN
```

The secret value must be a **fine-grained personal access token** owned by `conz20`, configured with:

- Resource owner: `conz20`
- Repository access: **Only** `Brightdesk-Assets`
- Repository permission: **Contents: read and write**
- No access to the other 28 repositories and no additional write permissions.

GitHub documents that the Create a repository dispatch event endpoint accepts a fine-grained token with Contents: write. The token is used only to send the notification to Brightdesk-Assets. It cannot read or change the source repository, and it cannot modify Project #4 directly.

Add the same token value as the repository Actions secret in each of the 29 approved Brightdesk repositories. Do not add it as a plaintext file, variable, workflow input, public log value or commit. Do not reuse `BRIGHTDESK_PROJECT_TOKEN`, `GITHUB_TOKEN`, or the read-only Brightdesk GitHub App credential.

The secret setup is an owner-side GitHub settings action. The connected repository tools cannot create or read Actions secret values, so secret coverage must be verified without displaying the values.

## Activation and verification

Event forwarding is not live for a repository until all of these are true:

1. The pinned publisher action and that repository's small event-forwarder workflow have been reviewed and merged.
2. `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` is configured in that repository's Actions secrets.
3. A real event is sent from that repository and a central Brightdesk-Assets run starts on protected `main`.
4. The central run completes a full 29-repository reconciliation and reports safe aggregate results.

A missing token produces a warning and skips delivery; it must never be represented as a successful dispatch. Fork-originated pull-request workflows do not receive repository secrets and may not dispatch; the central 10-minute scan remains the recovery path.

## Security boundaries

- Source workflows run on GitHub-hosted `ubuntu-latest` and do not check out or execute pull-request source code.
- Do not use `pull_request_target`.
- The fine-grained dispatch token is limited to Brightdesk-Assets only.
- The Project-board token stays in the final protected-main monitor step in Brightdesk-Assets. It is never passed to source workflows, reusable actions, or pull-request code.
- The portfolio GitHub App remains read-only across the 29 repositories.
- The source event is not trusted as work-item data; the central monitor obtains current source evidence itself.
- The 10-minute checks run as scheduled jobs on standard GitHub-hosted Ubuntu runners in the public Brightdesk-Assets repository; no runner stays online between runs. Standard GitHub-hosted runner usage in public repositories is free. No external always-on server, private/self-hosted machine, paid compute, automatic merge or release is introduced.
