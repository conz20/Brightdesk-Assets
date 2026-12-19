# Brightdesk Assets — contributor and agent instructions

## Repository purpose

Brightdesk-Assets is the shared, offline-first library for original Brightdesk identity artwork, product artwork, Help diagrams and release-image candidates. It is engineering and provenance infrastructure, not a customer product, runtime asset server, CDN or external dependency.

The customer portfolio contains exactly ten products: Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do and Workspace. Brightdesk Office Suite brings those products together; it is not an eleventh product. Brightdesk-Wiki is the separate customer Help website. Brightdesk-AI is private internal engineering tooling, not a customer product.

Do not create extra customer products or introduce Outlook, OneDrive, Teams or other unapproved product names as Brightdesk products.

## Preserve existing artwork

- Preserve the original artwork and its source history. Do not redraw, recolour, reshape, normalize, replace or silently substitute a mark or wordmark.
- Keep the full Brightdesk Office Suite wordmark distinct from the standalone Pages/Sheets product wordmark.
- Keep the Office Suite primary and secondary marks as separate source identities.
- Keep the two standalone-product mark variants distinct: the shared Pages/Sheets/Decks/Notes/Database/Forms/Lists/Planner version and the To Do/Workspace version.
- Do not change approved artwork based on visual preference alone. A visual change requires an explicit owner decision.
- Do not assume that similar-looking files are duplicates. Compare exact file contents and repository history before proposing consolidation.
- Never delete an existing asset, source copy, provenance record, notice or historical reference merely because another copy appears newer.

## Asset rights and customer packaging

The presence of an asset in GitHub, a product repository or this library does not grant redistribution or installer-bundling permission.

Before an asset is approved for customer packaging, record and verify:
- its stable asset ID and exact repository path;
- its intended purpose, product assignment and useful alternative text;
- the creator, publisher, original source and source version;
- the applicable licence and evidence of permitted modification, redistribution, commercial use and embedding;
- required attribution, notices, reserved-name restrictions and other licence conditions;
- the exact file's SHA-256 digest; and
- explicit owner approval for redistribution and customer-installer bundling.

Free access or a free download is not proof of redistribution permission. Do not guess licence terms or describe an asset as cleared when evidence is incomplete. Quarantine uncertain third-party assets and preserve the evidence needed to review them.

Preserve the eight existing approved placeholder entries in `assets/manifest.json`; do not clear, weaken or silently alter them. Add any new entry only after its exact file has complete provenance, licence and rights evidence, SHA-256 verification, intended product scope and explicit owner approval for redistribution and customer-installer bundling. Do not use a documentation change, passing test or matching Git blob SHA as a substitute for that approval.

Customer applications must bundle approved assets locally. Do not add a CDN, runtime asset server, remote image host or network dependency for artwork.

## Brand, copyright and third-party boundaries

Use original Brightdesk names, artwork and product identity. Microsoft may be used as a product-quality and workflow reference, but do not copy Microsoft code, logos, proprietary artwork or distinctive trade dress. Adobe is a capability reference only: do not install, bundle, depend on, integrate with or require Adobe applications or services.

Preserve third-party notices and licence texts exactly as required. The repository's code licence does not automatically relicense every image, font, icon or other asset stored here. Keep each third-party asset's terms separate from Brightdesk-owned code and artwork.

## Portfolio privacy and customer commitments

Brightdesk is free forever. Do not introduce subscriptions, trials, paid tiers, billing, customer accounts, sign-in, passwords, profiles, activation codes or licence servers.

Do not add telemetry, analytics, advertising, crash reporting, customer-content uploads, cloud storage, cloud synchronisation, hosted collaboration or remote processing of customer documents or text. Customer product internet access is restricted to official Brightdesk updates and Brightdesk-controlled language-resource discovery, download and update. Do not add third-party runtime dictionary downloads.

Do not change repository visibility, access permissions, branch protection, secrets, tokens, release settings or billing/Actions spending settings as part of an asset change.

## Toolchains and dependencies

Brightdesk-Assets uses **Node.js 26.15.1 LTS** for local asset validation and GitHub-hosted quality checks. This repository pin was refreshed on 19 December 2026 to the security-fixed LTS release. Node.js 26.15.1 contains the fix for the critical `JSON.parse()` memory-corruption issue affecting earlier Node.js 26 releases. See the [official Node.js security notice](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability) and [26.15.1 release notes](https://nodejs.org/en/blog/release/v26.15.1).

The exact repository pin is kept aligned across `.node-version`, `.nvmrc`, `package.json`, the quality workflow and its regression test. This repository does not use Rust, Electron or electron-builder; do not add them merely to mirror other Brightdesk toolchains.

Before the next version update, verify the latest official stable Node.js LTS patch and relevant security advisories. Use stable, non-prerelease releases only. Update all applicable selectors, workflow pins, tests and documentation together. Keep dependencies minimal and prefer the existing validation scripts.

## Documentation and evidence

- Read the root README, asset governance guide, manifest schema and source asset catalog before changing assets or their metadata.
- Keep the README, asset catalog, gallery, location register, manifest and schema consistent.
- Distinguish source artwork, proposed concepts and mock-ups from screenshots of running software. Never call a preview or illustration a verified screenshot.
- A source path or Git blob SHA confirms file identity at that revision; it does not prove visual rendering in a packaged app.
- A passing test confirms only what that test actually checks. Record exact commit and workflow evidence for validation claims.
- Update the relevant documentation in the same pull request whenever asset contents, status, provenance, approval or validation evidence changes.

## Safe change and review process

1. Start from the current `main` branch and use a dedicated feature branch.
2. Inspect the target files and their history before editing. Identify every source copy and consumer that could be affected.
3. Prefer additive changes. Do not remove or replace existing files unless the change is explicitly required, reviewed and proven safe.
4. Make the smallest change that solves the stated task. Keep unrelated artwork, manifests, source files, permissions and workflows untouched.
5. Add or update focused validation for schema, paths, hashes, local/offline references and required provenance fields.
6. Run the repository's documented checks on the exact proposed commit. Do not weaken tests or claim checks that did not run.
7. Keep work in a pull request for review. Do not publish a release, approve an asset, or merge artwork into customer packaging without explicit owner approval.

Never expose tokens, private keys, signing credentials, recovery codes or private reports in files, commits, screenshots, issues or logs. Do not request secret values in chat.


## Mandatory Brightdesk portfolio isolation

This repository belongs only to the Brightdesk portfolio. The complete cross-repository allowlist is the following exact set of 29 repositories owned by `conz20`:

- `conz20/Brightdesk-suite`
- `conz20/Brightdesk-Pages`
- `conz20/Brightdesk-Sheets`
- `conz20/Brightdesk-Decks`
- `conz20/Brightdesk-Notes`
- `conz20/Brightdesk-Database`
- `conz20/Brightdesk-Forms`
- `conz20/Brightdesk-AI`
- `conz20/Brightdesk-Lists`
- `conz20/Brightdesk-Planner`
- `conz20/Brightdesk-To-Do`
- `conz20/Brightdesk-Workspace`
- `conz20/Brightdesk-Fonts`
- `conz20/Brightdesk-Localization`
- `conz20/Brightdesk-Engine`
- `conz20/Brightdesk-Design-System`
- `conz20/Brightdesk-Common-Libs`
- `conz20/Brightdesk-Common-Actions`
- `conz20/Brightdesk-Developer-Tools`
- `conz20/Brightdesk-Extensions`
- `conz20/Brightdesk-Wiki`
- `conz20/Brightdesk-Release-Tools`
- `conz20/Brightdesk-Services`
- `conz20/Brightdesk-Type-Preview`
- `conz20/Brightdesk-Assets`
- `conz20/Brightdesk-Printing`
- `conz20/Brightdesk-Voice`
- `conz20/Brightdesk-Archives`
- `conz20/Brightdesk-Resource-Delivery`

Rules for every contributor, AI agent, workflow, scheduled job, event forwarder, audit, backup, restore, scan, report and Project #4 operation:

1. Treat the list above as a strict allowlist, not a naming convention. A `Brightdesk-` prefix, search result, installed-app entry or repository owner match is not sufficient.
2. Validate the exact owner and full repository name against the allowlist before reading repository contents or processing issues, pull requests, branches, commits, workflow runs or metadata.
3. Never clone, fetch, inspect, back up, restore, scan, build, report on, dispatch events for, or track a repository outside this allowlist.
4. Project #4 may contain and reconcile work only from these 29 repositories. Never create a Project #4 card from an unapproved source or an unverified source marker.
5. Scope GitHub App tokens, checkouts, API calls and automation fan-out to the exact allowed repositories. Do not use owner-wide or prefix-based fallbacks.
6. If an inventory is incomplete or a source cannot be matched exactly, fail closed and make no board changes. Do not silently widen the scope.
7. Adding a repository to the allowlist requires a separate, explicit owner instruction and coordinated updates to the monitor, event receiver, token scopes, tests and repository instructions.

The separate `conz20/AI-Feature-Hider` repository (Hide Gemini) is not a Brightdesk repository and is explicitly outside this scope. Do not inspect, scan, change, automate, report on or otherwise include it in Brightdesk work.

No unrelated repository or project is part of Brightdesk. Keep all Brightdesk work, automation, credentials, tracking, documentation and artifacts inside the allowlist above.
