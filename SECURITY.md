# Brightdesk Security Policy

**Repository:** Brightdesk-Assets  
**Owner model:** Owner-controlled; repository access requires explicit approval for this repository and task.

## Supported versions

The Brightdesk 0.1.0 release is in preparation. Security fixes are assessed against the default `main` branch and the exact affected commit. Each asset release must identify the exact source files and integrity digests.

## Reporting a vulnerability

Do not publish vulnerability details, exploit steps, credentials, private data or unreleased security information in public issues, pull requests, discussions or commits.

- **Public repositories:** Use GitHub's **Security → Report a vulnerability** option only when it is visible and enabled. A `SECURITY.md` file alone does not enable private vulnerability reporting.
- **If private reporting is unavailable:** Request a private reporting route without technical details, exploit code, secrets or sensitive material.
- **Private repositories:** Use an owner-approved private channel. Do not copy private assets, source files or build output to an unapproved external service.

No bug bounty or fixed response-time commitment is offered. Use synthetic examples and never attach personal information, tokens, signing keys or recovery codes.

## Scope and asset provenance

This policy covers original and third-party artwork, icons, illustrations, images, templates, fonts, source files, metadata, manifests, checksums and asset packaging.

For each third-party item, record its exact source, creator/publisher, version, licence, permitted modification and redistribution, required attribution, reserved-name rules, intended use and SHA-256 digest. Free download does not automatically permit redistribution, embedding or commercial use. Quarantine assets whose provenance or licence terms are incomplete.

Do not label a third-party asset as Brightdesk-owned. Keep original Brightdesk artwork separate from third-party resources and preserve all required upstream notices.

## Response and handling

- Treat reports as confidential and share details only with people explicitly approved by the project owner.
- Preserve only the minimum non-sensitive evidence needed to investigate.
- Revoke or rotate exposed credentials; removing them from a later commit is not sufficient.
- Record the affected asset, provenance, licence, digest, fix commit and verification.
- Coordinate public disclosure only after the issue and fix have been assessed.

## Repository access

A report, issue, pull request, fork or contribution does not grant repository access. CODEOWNERS requests review but does not enforce it unless a matching branch rule requires code-owner approval.

## Release security

Distributed asset bundles must retain required third-party notices and be traceable to reviewed source files and SHA-256 digests. Do not claim that an asset is cleared for redistribution until the exact file and applicable licence have been reviewed.


## Project #4 monitor permissions

The Project #4 monitor uses two independent credentials:

- The short-lived GitHub App token is restricted to the approved Brightdesk repositories and read-only access to Contents, Issues, Pull Requests, Checks and Commit statuses. Checks and Commit statuses are needed only to read the aggregate StatusCheckRollup counts for exact-current-head PR validation. Individual CheckRun and StatusContext details are not queried.
- The owner-managed Project token is a separate classic PAT with the `project` scope only. It is reserved for the protected-main monitor step and is not available to feature-branch validation or pull-request code.

All push-triggered and scheduled executions are dry-run only. Manual protected-main runs default to dry-run; a write requires an explicit `workflow_dispatch` with `apply=true`. The Project token is never passed to source validation. Detailed board reports remain on the ephemeral runner; public summaries contain aggregate counts and safe error categories only.


## Project #4 source event delivery

The source event publisher uses a separate fine-grained credential with access to **Brightdesk-Assets only** and the minimum `Contents: write` repository permission required by GitHub's repository-dispatch endpoint. It is stored as the `BRIGHTDESK_PROJECT4_DISPATCH_TOKEN` Actions secret in each source repository. The credential is never reused for reading source repositories or writing the Project board. The publisher sends only the approved source repository name, event category and schema version. It does not forward private issue/PR content, comments, commit messages, file paths, logs, check output, artifacts or source code.

The source workflow must not use `pull_request_target`, check out or execute untrusted pull-request code, or receive the Project-board token. The central receiver independently validates the exact 29-repository allowlist and re-reads current state using the read-only GitHub App. The Project-board token remains confined to the final protected-main monitor step. The daily full scan remains the recovery path for missing credentials, fork-originated events, failed deliveries and scheduler delays.
