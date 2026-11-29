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
| Brightdesk-Pages | `src/assets/brand/brightdesk-mark.svg` | `src/assets/icons/pages.svg` | Loads the mark as favicon/sidebar brand. The Pages SVG appears in its own App Centre card and product-title icon. Cross-product switch navigation still uses text glyphs. |
| Brightdesk-Sheets | `src/assets/brand/brightdesk-mark.svg` | `src/assets/icons/sheets.svg` | Loads the mark as favicon/sidebar brand and the Sheets SVG in its own App Centre card. Cross-product switch navigation still uses text glyphs. |
| Brightdesk-Decks | `src/branding/mark.svg` | `src/branding/icons/decks.svg` | Loads the mark as favicon/sidebar brand and the Decks SVG in its own App Centre card. Cross-product switch navigation still uses text glyphs. |
| Brightdesk-Notes | `src/branding/mark.svg` | `src/branding/icons/notes.svg` | Loads the mark as favicon/sidebar brand and the Notes SVG in its own App Centre card. Cross-product switch navigation still uses text glyphs. |
| Brightdesk-Database | `src/branding/mark.svg` | `src/branding/icons/database.svg` | Loads the mark as favicon/sidebar brand and the Database SVG in its own App Centre card. Cross-product switch navigation still uses text glyphs. |
| Brightdesk-Forms | `src/branding/mark.svg` | `src/branding/icons/forms.svg` | Loads the mark as favicon/sidebar brand and the Forms SVG in its own App Centre card. Cross-product switch navigation still uses text glyphs. |
| Brightdesk-Lists | `assets/branding/mark.svg` | `assets/branding/icons/lists.svg` | On `main`, the sidebar uses a text `B` placeholder; both SVGs are outside the `src/**/*` package rule. The App Centre and cross-product switch navigation also use text glyphs, not these product SVGs. |
| Brightdesk-Planner | `assets/branding/mark.svg` | `assets/branding/icons/planner.svg` | On `main`, the sidebar uses a text `B` placeholder; both SVGs are outside the `src/**/*` package rule. The App Centre and cross-product switch navigation also use text glyphs, not these product SVGs. |
| Brightdesk-To-Do | `assets/branding/mark.svg` | `assets/branding/icons/to-do.svg` | On `main`, the sidebar uses a text `B` placeholder; both SVGs are outside the `src/**/*` package rule. The App Centre and cross-product switch navigation also use text glyphs, not these product SVGs. |
| Brightdesk-Workspace | `assets/branding/mark.svg` | `assets/branding/icons/workspace.svg` | On `main`, the sidebar uses a text `B` placeholder; both SVGs are outside the `src/**/*` package rule. The App Centre and cross-product switch navigation also use text glyphs, not these product SVGs. |

### Product-icon coverage and cross-product navigation

The renderer's product-icon handling is not uniform. In Pages, Sheets, Decks, Notes, Database and Forms, the current product's own SVG is loaded in its App Centre product card. Pages also adds its SVG beside the product title. That does **not** mean the cross-product navigation uses the original product icons.

All ten standalone `src/app.js` renderers currently build cross-product switch-navigation icons as text-bearing `span.app-icon` elements using `item.icon`. The switch navigation therefore uses initials or text glyphs instead of the ten product SVGs. Lists, Planner, To Do and Workspace also use text glyphs in their App Centre cards; their dedicated product icon SVGs remain at root-level paths outside the `src/**/*` package rule. The larger `src/assets/apps/<product>.svg` files are App Centre preview artwork, not replacements for product icons.

This conflicts with the shared visual standard, which requires original product icon artwork and prohibits initials or text glyphs as application icons. Track it as a separate ten-product icon-navigation follow-up: package each product's exact SVG locally in every standalone app, use the SVGs in the switch navigation and App Centre cards, and add regression tests. Do not mistake the four corporate-mark fixes listed below for completion of this product-icon work. These are source-level findings, not proof of visuals in packaged installers.

### Ten-product product-icon implementation — 29 November 2026

The ten product-icon implementation pull requests now carry the canonical product SVGs into their respective standalone app branches. Each branch maps the product IDs to local SVG files and uses the shared lookup for the App Centre and cross-product navigation. The ten SVG files were checked against the canonical copies in `Brightdesk-Assets/assets/product-icons/`; each matched its source Git blob byte-for-byte. This is separate from the corporate-mark changes below.

The table records the exact branch heads checked. All ten pull requests remain open drafts and unmerged. Eight have passing product and README checks. Lists and Notes remain blocked by the private GitHub Actions capacity limit; no paid runner, personal runner or local-machine workaround was used.

| Product | Pull request | Exact head checked | Latest verification |
| --- | --- | --- | --- |
| Pages | [PR #122](https://github.com/conz20/Brightdesk-Pages/pull/122) | [`cf1b75f2aa6490efded64e2853c17d2616db971c`](https://github.com/conz20/Brightdesk-Pages/commit/cf1b75f2aa6490efded64e2853c17d2616db971c) | Product checks passed, [README freshness passed](https://github.com/conz20/Brightdesk-Pages/actions/runs/46232685923), and [archive-controller validation passed](https://github.com/conz20/Brightdesk-Pages/actions/runs/46232685948). [Product run](https://github.com/conz20/Brightdesk-Pages/actions/runs/46232685847). Installer and release jobs were skipped. |
| Sheets | [PR #23](https://github.com/conz20/Brightdesk-Sheets/pull/23) | [`71b71e96f481c4bcc0442ab25cc5e89f097d7877`](https://github.com/conz20/Brightdesk-Sheets/commit/71b71e96f481c4bcc0442ab25cc5e89f097d7877) | Product tests, release preflight and npm audit passed; [README freshness passed](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46232716395). [Product run](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46232716396). |
| Decks | [PR #21](https://github.com/conz20/Brightdesk-Decks/pull/21) | [`496cb51eb178ab616ef3e4085fec533061802720`](https://github.com/conz20/Brightdesk-Decks/commit/496cb51eb178ab616ef3e4085fec533061802720) | Product tests, release preflight and npm audit passed; [README freshness passed](https://github.com/conz20/Brightdesk-Decks/actions/runs/46232721056). [Product run](https://github.com/conz20/Brightdesk-Decks/actions/runs/46232721069). |
| Notes | [PR #21](https://github.com/conz20/Brightdesk-Notes/pull/21) | [`356a2c52456d220e912cca390765ce0208063e64`](https://github.com/conz20/Brightdesk-Notes/commit/356a2c52456d220e912cca390765ce0208063e64) | Blocked: branch is 14 commits behind `main`, with 31 changed paths requiring full integration. It still contains a retired self-hosted macOS runner workflow. Private Actions capacity is exhausted, so no current-head CI was run. Do not use a local, personal or paid runner. |
| Database | [PR #21](https://github.com/conz20/Brightdesk-Database/pull/21) | [`1e86e46d2959aaba4d86294f9993ea045e62ae72`](https://github.com/conz20/Brightdesk-Database/commit/1e86e46d2959aaba4d86294f9993ea045e62ae72) | Product tests, release preflight and npm audit passed; [README freshness passed](https://github.com/conz20/Brightdesk-Database/actions/runs/46232737480). [Product run](https://github.com/conz20/Brightdesk-Database/actions/runs/46232737476). |
| Forms | [PR #21](https://github.com/conz20/Brightdesk-Forms/pull/21) | [`55b42c8aee61fc513a95abb2c25c416c8147ac0f`](https://github.com/conz20/Brightdesk-Forms/commit/55b42c8aee61fc513a95abb2c25c416c8147ac0f) | Product tests passed after correcting a stale icon-path assertion; [README freshness passed](https://github.com/conz20/Brightdesk-Forms/actions/runs/46232741045). [Product run](https://github.com/conz20/Brightdesk-Forms/actions/runs/46232740976). |
| Lists | [PR #31](https://github.com/conz20/Brightdesk-Lists/pull/31) | [`388fbf2a761d9269350f3690fddee871310b71ab`](https://github.com/conz20/Brightdesk-Lists/commit/388fbf2a761d9269350f3690fddee871310b71ab) | Blocked: private GitHub-hosted Actions could not allocate a runner before job steps because the included capacity was exhausted. No test assertion ran, so product checks remain unverified. Do not retry until included capacity returns. |
| Planner | [PR #29](https://github.com/conz20/Brightdesk-Planner/pull/29) | [`e207494d7cf04d9151a1e3f2597faac86f7a076c`](https://github.com/conz20/Brightdesk-Planner/commit/e207494d7cf04d9151a1e3f2597faac86f7a076c) | Rust format/lint/tests/native build, app tests with the native engine required, release configuration and [README freshness passed](https://github.com/conz20/Brightdesk-Planner/actions/runs/46233079751). [Product run](https://github.com/conz20/Brightdesk-Planner/actions/runs/46233079767). |
| To Do | [PR #27](https://github.com/conz20/Brightdesk-To-Do/pull/27) | [`c654b5bcca8cea456281f26713b3f18c55478f79`](https://github.com/conz20/Brightdesk-To-Do/commit/c654b5bcca8cea456281f26713b3f18c55478f79) | Full quality checks, including Rust/native tests, app tests and release configuration, and [README freshness passed](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46233084806). [Product run](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46233084818). |
| Workspace | [PR #31](https://github.com/conz20/Brightdesk-Workspace/pull/31) | [`7e2518788343799e8b3ba451faa8e7196a493377`](https://github.com/conz20/Brightdesk-Workspace/commit/7e2518788343799e8b3ba451faa8e7196a493377) | Full quality checks, including Rust/native tests, app tests and release configuration, and [README freshness passed](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46233089614). [Product run](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46233089645). |

The passing runs above validate source/tests on their listed PR heads only. No installer matrix or release publication was run for this icon work. The branch-level SVG/hash checks and CI do not replace desktop visual review or packaged-installer verification. The PRs remain drafts until those checks, owner review and separate asset-approval requirements are complete.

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

### Mark source variation still needs review

Lists and Planner use mark blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`, which is byte-for-byte identical to the shared-library standalone mark and the mark used by Pages/Sheets. To Do and Workspace use a second, mutually identical mark, blob `3e84734f191fab9858541d53060211d4359aa107`. Both variants have the same 160 × 160 canvas, navy rounded-square base and four-panel arrangement, but the difference is more than colour: the Lists/Planner/shared variant defines a cyan-to-violet gradient for the upper-left panel and rounds the outer upper-right and lower-right panel corners; the To Do/Workspace variant uses a solid `#53C8E8` upper-left fill and changes the upper-right and lower-right panel paths to square-corner rectangles. The lower-left panel path remains the same. Thus the To Do/Workspace file is a distinct geometric variant, not merely a flat-colour export of the same path set. The four original mark files were added on 4 November 2026 in separate commits all titled “Add Brightdesk brand mark”. **Owner decision — 29 November 2026:** retain both existing variants as they are. Keep the shared/Pages/Sheets/Lists/Planner mark and the To Do/Workspace mark unchanged as separate source artwork. Do not recolour, reshape, replace or silently normalize either variant. This is a decision to preserve the existing product artwork; it does not grant redistribution, bundling or installer approval. Brightdesk-suite also has a secondary gradient mark (blob `77e44ebf54fdfae670952bec2a389a647bf58ce7`) and a separate native Suite mark (blob `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd`).

The four renderer PRs copy each product's existing local artwork without altering it. That preserves source provenance but does not approve the flat-colour variant or settle whether all ten standalone products should use one mark. Keep both versions unchanged until the owner confirms the intended product mark.



## Follow-up work identified by this audit

1. Preserve the documented Pages/Sheets standalone-product wordmark as a separate lockup from the full Brightdesk Office Suite wordmark. Do not reuse it for Suite identity or replace either source file without a separate brand decision.
2. Preserve the two approved existing standalone mark variants: the shared/Pages/Sheets/Lists/Planner version and the distinct To Do/Workspace version. Do not alter either SVG without a new explicit brand decision. This visual preservation decision does not approve redistribution or customer-installer bundling.
3. Complete and review the four standalone renderer branding fixes. The proposed changes are recorded in the separate pull requests listed in the implementation follow-up section above; keep them unmerged until owner review, asset approval and exact-head verification are complete.
4. Complete owner review and remaining verification for the ten-product icon implementation PRs listed above. Eight exact-head CI checks pass; Lists and Notes remain blocked. Keep all ten drafts unmerged until the remaining integration, desktop visual review, asset approval and packaged-installer checks are complete.
5. Keep the two existing in-source renderer layouts documented: Pages/Sheets use `src/assets/brand/` and `src/assets/icons/`, while Decks/Notes/Database/Forms use `src/branding/` and `src/branding/icons/`. The four renderer-fix PRs use `src/assets/brand/` for the newly added brand mark. These paths are all under `src/`; avoid a bulk path migration unless a tested product requirement justifies it.
6. Keep `docs/source-asset-catalog.md` explicit that the library's `912e04...` wordmark is a historical 14 November Pages source snapshot, now linked to its exact source commit. Pages and Sheets current root wordmarks share the separate `8a89d2...` blob from 28 November. The two source identities are documented; preserve them as separate lockups.
7. Keep the shared asset approval manifest empty until exact rights, provenance, redistribution and bundling evidence is complete.

## Audit method and evidence boundary

The audit enumerated recursive Git trees for all 28 repositories on their default `main` branches, then inspected the relevant wordmark, mark, HTML renderer, package `files` rules, native icon preparation references and existing logo PR history. Paths and blob SHAs are repository evidence; renderer references establish source-level use, not successful visual rendering in a packaged installer.

No source artwork, application behaviour, manifest approval, native icon output or installer was changed by this register. Recheck the live paths and hashes before a later artwork migration.
