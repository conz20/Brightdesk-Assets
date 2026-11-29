# Brightdesk logo and brand asset location register

**Audit date:** 29 November 2026  
**Scope:** All 28 repositories under the Brightdesk GitHub portfolio  
**Purpose:** Record where the Brightdesk wordmark, Suite mark, product marks, product icons and Help favicon are stored, and distinguish source files from assets actually loaded by product applications.

This is a location and source-reference register. It is not a trademark opinion, rights approval, installer-bundling approval, visual sign-off or proof that a logo is correctly rendered in a packaged application.

## Rules for reading this register

- **Full wordmark** means the four-panel Brightdesk symbol alongside the wordmark. The official Suite lockup also carries the `OFFICE SUITE` descriptor.
- **Suite mark** means the four-panel geometric symbol without the wordmark.
- **Product icon** means the separate glyph that identifies Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner, To Do or Workspace. It is not a replacement for the Brightdesk corporate mark.
- A file in a repository is not necessarily loaded at runtime. The standalone products package `src/**/*`; files outside `src/` are not included by that file rule unless a build script explicitly copies them.
- Brightdesk-Assets is the shared artwork library and provenance/approval location. It is not a CDN or a runtime dependency. Customer applications must bundle their required, approved assets locally.
- Never add artwork to `assets/manifest.json` or a customer installer merely because it is present in GitHub. The manifest is intentionally empty until each file has complete rights evidence, explicit redistribution approval and explicit bundling permission.

## Canonical shared and Suite locations

| Purpose | Repository path | Current source reference |
| --- | --- | --- |
| Shared-library full wordmark | `Brightdesk-Assets/assets/branding/brightdesk-logo.svg` | Git blob `912e04ca6b06c48269138e0831a7aa1b49175312` |
| Shared-library standalone mark | `Brightdesk-Assets/assets/branding/brightdesk-mark.svg` | Git blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5` |
| Suite full wordmark | `Brightdesk-suite/assets/brand/brightdesk-logo.svg` | Same Git blob as the shared-library wordmark above |
| Suite native app mark source | `Brightdesk-suite/src/assets/brand/brightdesk-suite-mark.svg` | Git blob `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd` |
| Suite secondary mark source | `Brightdesk-suite/src/assets/brand/brightdesk-mark.svg` | Git blob `77e44ebf54fdfae670952bec2a389a647bf58ce7` |
| Product icon source collection | `Brightdesk-Assets/assets/product-icons/` | Ten product-specific SVG files |

The Suite full wordmark and the shared-library wordmark are byte-for-byte identical. The Suite's native installer icon uses the separate `brightdesk-suite-mark.svg` source through `scripts/prepare-platform-icons.js`; it does not use the full wordmark as its native application icon.

The Suite Home renderer deliberately does not display the Suite mark as a repeated Home-navigation logo. The mark is used for native application identity. This separation is covered by the Suite app-icon regression test.

## Standalone product repositories

The ten standalone products have their own local application files. Their paths are not yet fully consistent.

| Product repository | Brand mark file on `main` | Product icon file on `main` | Observed standalone renderer use |
| --- | --- | --- | --- |
| Brightdesk-Pages | `src/assets/brand/brightdesk-mark.svg` | `src/assets/icons/pages.svg` | Loads the mark as favicon and sidebar brand; loads Pages icon in product navigation |
| Brightdesk-Sheets | `src/assets/brand/brightdesk-mark.svg` | `src/assets/icons/sheets.svg` | Loads the mark as favicon and sidebar brand; loads Sheets icon in product navigation |
| Brightdesk-Decks | `src/branding/mark.svg` | `src/branding/icons/decks.svg` | Loads the mark as favicon and sidebar brand; loads Decks icon in product navigation |
| Brightdesk-Notes | `src/branding/mark.svg` | `src/branding/icons/notes.svg` | Loads the mark as favicon and sidebar brand; loads Notes icon in product navigation |
| Brightdesk-Database | `src/branding/mark.svg` | `src/branding/icons/database.svg` | Loads the mark as favicon and sidebar brand; loads Database icon in product navigation |
| Brightdesk-Forms | `src/branding/mark.svg` | `src/branding/icons/forms.svg` | Loads the mark as favicon and sidebar brand; loads Forms icon in product navigation |
| Brightdesk-Lists | `assets/branding/mark.svg` | `assets/branding/icons/lists.svg` | The current `src/index.html` uses a text `B` placeholder. The listed root-level assets are outside the `src/**/*` package file rule and are not the renderer's active logo. |
| Brightdesk-Planner | `assets/branding/mark.svg` | `assets/branding/icons/planner.svg` | The current `src/index.html` uses a text `B` placeholder. The listed root-level assets are outside the `src/**/*` package file rule and are not the renderer's active logo. |
| Brightdesk-To-Do | `assets/branding/mark.svg` | `assets/branding/icons/to-do.svg` | The current `src/index.html` uses a text `B` placeholder. The listed root-level assets are outside the `src/**/*` package file rule and are not the renderer's active logo. |
| Brightdesk-Workspace | `assets/branding/mark.svg` | `assets/branding/icons/workspace.svg` | The current `src/index.html` uses a text `B` placeholder. The listed root-level assets are outside the `src/**/*` package file rule and are not the renderer's active logo. |

### Wordmark variation that must remain explicit

Brightdesk-Pages and Brightdesk-Sheets also contain `assets/brand/brightdesk-logo.svg` at the repository root. Both files currently share Git blob `8a89d2c5d8b7997ebde3e38b293adec4521b1374`. This is a 520 × 160 lockup with the capitalised word “Brightdesk” and no `OFFICE SUITE` descriptor.

That is a different composition from the 640 × 160 official Suite wordmark in Brightdesk-Assets and Brightdesk-suite (lowercase “brightdesk” plus `OFFICE SUITE`). The 28 November 2026 Pages and Sheets identity commits explicitly describe this as a standalone Brightdesk wordmark for product documentation. Treat it as the intentional standalone-product lockup for Pages and Sheets. Keep it separate from the full Office Suite wordmark; do not silently overwrite or substitute either artwork.

### Embedded product copies in the Suite repository

The Suite repository also contains ten embedded product source directories:

- `Brightdesk-suite/Brightdesk-Pages/`
- `Brightdesk-suite/Brightdesk-Sheets/`
- `Brightdesk-suite/Brightdesk-Decks/`
- `Brightdesk-suite/Brightdesk-Notes/`
- `Brightdesk-suite/Brightdesk-Database/`
- `Brightdesk-suite/Brightdesk-Forms/`
- `Brightdesk-suite/Brightdesk-Lists/`
- `Brightdesk-suite/Brightdesk-Planner/`
- `Brightdesk-suite/Brightdesk-To-Do/`
- `Brightdesk-suite/Brightdesk-Workspace/`

Each embedded product has:
- `assets/branding/brightdesk-suite-mark.svg` for its packaging/documented native application identity; and
- `src/assets/brand/brightdesk-suite-mark.svg` for renderer use.

The ten embedded `src/index.html` files currently reference `assets/brand/brightdesk-suite-mark.svg` in their brand header. This monorepo state is not identical to the separately maintained product repositories; do not assume a file or UI change in one copy automatically updates the other.

## Brightdesk Help / Wiki

`Brightdesk-Wiki/docs/favicon.svg` is the Help website favicon. The site also stores the ten product icons under `Brightdesk-Wiki/assets/icons/` and article-ready copies under its documentation asset directories.

Brightdesk-Wiki is the separate customer Help website, not an eleventh customer application. Its favicon is a website identity asset; the ten icons remain product identifiers. Keep Help website artwork and application packaging responsibilities distinct.

## Repositories with no matching logo or icon paths

The recursive default-branch path audit found no matching logo, brand, favicon or icon-file paths in these 15 supporting repositories at the audit date:

- Brightdesk-AI
- Brightdesk-Fonts
- Brightdesk-Localization
- Brightdesk-Engine
- Brightdesk-Design-System
- Brightdesk-Common-Libs
- Brightdesk-Common-Actions
- Brightdesk-Developer-Tools
- Brightdesk-Extensions
- Brightdesk-Release-Tools
- Brightdesk-Services
- Brightdesk-Type-Preview
- Brightdesk-Printing
- Brightdesk-Voice
- Brightdesk-Archives

This means no matching paths were found in their current repository trees. It does not mean those repositories can never refer to an asset by generated path, dependency or build configuration.

## Existing logo restoration history

- Brightdesk-suite PR #140, “Restore Brightdesk Suite branding and separate brand README”, is merged. It restored the original four-panel mark and wordmark and removed the incorrect copyright-mark artwork while preserving the approved Suite Home artwork.
- Brightdesk-suite PR #146, “brand: restore exact original Brightdesk wordmark SVG”, was closed as a no-op. Its review confirmed that the exact original full wordmark already existed on `main` with Git blob `912e04ca6b06c48269138e0831a7aa1b49175312`. No second restoration is needed.
- The Assets repository's open PR #12 is contributor-documentation work, not a logo-location change.

## Implementation follow-up — 29 November 2026

The four standalone renderer gaps identified above now have dedicated, separate draft pull requests. Each proposed change copies that repository's existing mark into `src/assets/brand/brightdesk-mark.svg`, uses the local SVG in the sidebar and as the favicon, adds a focused regression test, and documents the renderer asset in the root README. The copy remains inside the current `src/**/*` packaging rule. The existing mark artwork and the product preview icons in `src/assets/apps/` are unchanged.

| Product | Pull request | Current verification |
| --- | --- | --- |
| Brightdesk Lists | [PR #31](https://github.com/conz20/Brightdesk-Lists/pull/31) | Draft; GitHub Actions failed twice before a runner was allocated (`runner_id: 0`, no job steps). This is an infrastructure-start failure, not a reported test assertion failure. Full product checks remain unverified. |
| Brightdesk Planner | [PR #29](https://github.com/conz20/Brightdesk-Planner/pull/29) | Draft; app quality checks and README freshness check passed. |
| Brightdesk To Do | [PR #27](https://github.com/conz20/Brightdesk-To-Do/pull/27) | Draft; app quality checks and README freshness check passed. |
| Brightdesk Workspace | [PR #31](https://github.com/conz20/Brightdesk-Workspace/pull/31) | Draft; app quality checks and README freshness check passed. |

All four product pull requests were reported mergeable when checked. They remain drafts and have not been merged. Source-level regression tests and CI do not prove that the logo is visually correct in a packaged installer; platform build/installer verification remains separate.

The two current logo artwork variants are intentionally preserved: Lists and Planner use mark blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`, while To Do and Workspace use mark blob `3e84734f191fab9858541d53060211d4359aa107`. This work does not decide whether those two variations should eventually be unified.

## Follow-up work identified by this audit

1. Preserve the documented Pages/Sheets standalone-product wordmark as a separate lockup from the full Brightdesk Office Suite wordmark. Do not reuse it for Suite identity or replace either source file without a separate brand decision.
2. Complete and review the four standalone renderer branding fixes. The proposed changes are recorded in the separate pull requests listed in the implementation follow-up section below; keep them unmerged until owner review and exact-head verification are complete.
3. Keep the two existing in-source renderer layouts documented: Pages/Sheets use `src/assets/brand/` and `src/assets/icons/`, while Decks/Notes/Database/Forms use `src/branding/` and `src/branding/icons/`. The four renderer-fix PRs use `src/assets/brand/` for the newly added brand mark. These paths are all under `src/`; avoid a bulk path migration unless a tested product requirement justifies it. The product-specific icon source locations remain separately listed above.
4. Keep `docs/source-asset-catalog.md` explicit that the library's `912e04...` wordmark is a historical 14 November Pages source snapshot, now linked to its exact source commit. Pages and Sheets current root wordmarks share the separate `8a89d2...` blob from 28 November. The two source identities are documented; do not replace either artwork before the Pages/Sheets lockup decision is made.
5. Keep the shared asset approval manifest empty until exact rights, provenance, redistribution and bundling evidence is complete.

## Audit method and evidence boundary

The audit enumerated recursive Git trees for all 28 repositories on their default `main` branches, then inspected the relevant wordmark, mark, HTML renderer, package `files` rules, native icon preparation references and existing logo PR history. Paths and blob SHAs are repository evidence; renderer references establish source-level use, not successful visual rendering in a packaged installer.

No source artwork, application behaviour, manifest approval, native icon output or installer was changed by this register. Recheck the live paths and hashes before a later artwork migration.
