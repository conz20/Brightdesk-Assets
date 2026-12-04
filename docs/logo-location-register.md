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

### Ten-product product-icon implementation — live PR recheck, 29 November 2026

The ten current product-icon PR branches each contain all ten canonical SVGs under `src/assets/product-icons/`. A live Git blob comparison checked all 100 local files (ten icons in each of ten PR branches) against the ten canonical files in `Brightdesk-Assets/assets/product-icons/`. **All 100 copies match their canonical source blobs exactly.** Each branch also contains the local icon lookup and renderer wiring for the App Centre and cross-product navigation.

The four standalone mark/favicon fixes are included in the same PRs for Lists, Planner, To Do and Workspace. On the current heads, the added `src/assets/brand/brightdesk-mark.svg` files were compared with each product's original `assets/branding/mark.svg`: Lists and Planner both match blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`; To Do and Workspace both match blob `3e84734f191fab9858541d53060211d4359aa107`. All four copies are byte-for-byte identical to their respective originals. The two owner-approved visual variants remain distinct and unchanged.

The current PR branches are broader than an artwork-only change. Their changed files also include desktop window/sidebar layout work, such as `src/product-window.css`, sidebar sizing/labels, and related regression tests. Review those changes as part of each product PR; do not treat these as logo-only PRs.

A package file-scope check on all ten current PR heads found that every product's `package.json` build `files` list includes `src/**/*`. The ten canonical SVGs and the four added renderer brand marks are therefore within each product's configured package file set. This confirms configuration coverage only; it does not prove that an installer was built or that the artwork was present in a verified installed application.

All ten PRs remain open drafts. The exact current branch heads and latest available checks are below. Eight products have successful product-quality and README checks. Lists and Notes have failed workflow records with no executed steps or retrievable job logs, so their source tests remain unverified. Pages' branch was reconciled with current main at merge commit d99069ff574bc61ff0b08ca3ea1b01d97166520a; its current-head product test, README freshness and archive-sync checks all passed. Older-head checks do not count as current-head evidence.

| Product | Pull request | Exact current head | Latest current-head verification |
| --- | --- | --- | --- |
| Pages | [PR #122](https://github.com/conz20/Brightdesk-Pages/pull/122) | [`d99069ff574bc61ff0b08ca3ea1b01d97166520a`](https://github.com/conz20/Brightdesk-Pages/commit/d99069ff574bc61ff0b08ca3ea1b01d97166520a) | Product tests passed in [workflow #1015](https://github.com/conz20/Brightdesk-Pages/actions/runs/46258195794); [README freshness #726](https://github.com/conz20/Brightdesk-Pages/actions/runs/46258195730) and [archive sync #197](https://github.com/conz20/Brightdesk-Pages/actions/runs/46258195757) also passed. Installer-matrix and release jobs were skipped; no artifacts were produced. The branch now includes the latest five `main` commits (30 commits ahead, zero behind). |
| Sheets | [PR #23](https://github.com/conz20/Brightdesk-Sheets/pull/23) | [`66ab2f9fa75ae0680a41f51bd692ab19750efad3`](https://github.com/conz20/Brightdesk-Sheets/commit/66ab2f9fa75ae0680a41f51bd692ab19750efad3) | Product tests, release preflight and npm audit passed in [workflow #554](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46256073582); [README freshness #467](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46256073605) passed. Installer-matrix and release jobs were skipped; no installer artifacts were produced. |
| Decks | [PR #21](https://github.com/conz20/Brightdesk-Decks/pull/21) | [`a6b0b1f1e8c1ba47f6dff0bc11258689e3c89743`](https://github.com/conz20/Brightdesk-Decks/commit/a6b0b1f1e8c1ba47f6dff0bc11258689e3c89743) | Product tests, release preflight and npm audit passed in [workflow #637](https://github.com/conz20/Brightdesk-Decks/actions/runs/46256078395); [README freshness #577](https://github.com/conz20/Brightdesk-Decks/actions/runs/46256078420) passed. Installer-matrix and release jobs were skipped; no installer artifacts were produced. |
| Notes | [PR #47](https://github.com/conz20/Brightdesk-Notes/pull/47) | [`f1d0ae44899b90d4717cdb113b49a30b14f4918c`](https://github.com/conz20/Brightdesk-Notes/commit/f1d0ae44899b90d4717cdb113b49a30b14f4918c) | [Product workflow #317](https://github.com/conz20/Brightdesk-Notes/actions/runs/46246068837) and [README workflow #241](https://github.com/conz20/Brightdesk-Notes/actions/runs/46246068897) both failed before any step ran. Job records contain no steps or retrievable logs; no product test or README assertion ran. The old PR #21 is closed as superseded. |
| Database | [PR #21](https://github.com/conz20/Brightdesk-Database/pull/21) | [`ee216378593dfa4435524c57cf0b622cb1347a72`](https://github.com/conz20/Brightdesk-Database/commit/ee216378593dfa4435524c57cf0b622cb1347a72) | Product tests, release preflight and npm audit passed in [workflow #320](https://github.com/conz20/Brightdesk-Database/actions/runs/46256083890); [README freshness #241](https://github.com/conz20/Brightdesk-Database/actions/runs/46256083895) passed. Installer-matrix and release jobs were skipped; no installer artifacts were produced. |
| Forms | [PR #21](https://github.com/conz20/Brightdesk-Forms/pull/21) | [`176fc3f2a0ffff9cfba4d8949e73873048c8fffe`](https://github.com/conz20/Brightdesk-Forms/commit/176fc3f2a0ffff9cfba4d8949e73873048c8fffe) | Product tests, release preflight and npm audit passed in [workflow #311](https://github.com/conz20/Brightdesk-Forms/actions/runs/46255960550); [README freshness #241](https://github.com/conz20/Brightdesk-Forms/actions/runs/46255960588) passed. Installer-matrix and release jobs were skipped; no installer artifacts were produced. |
| Lists | [PR #31](https://github.com/conz20/Brightdesk-Lists/pull/31) | [`388fbf2a761d9269350f3690fddee871310b71ab`](https://github.com/conz20/Brightdesk-Lists/commit/388fbf2a761d9269350f3690fddee871310b71ab) | [App quality workflow #295](https://github.com/conz20/Brightdesk-Lists/actions/runs/46228266078) and [README freshness #263](https://github.com/conz20/Brightdesk-Lists/actions/runs/46228266076) failed before any steps ran. Job records contain no steps or retrievable logs; no code assertions ran. The source test result remains unverified. |
| Planner | [PR #29](https://github.com/conz20/Brightdesk-Planner/pull/29) | [`c6cb5823b6ce1ff63457f8c145529624320e2f87`](https://github.com/conz20/Brightdesk-Planner/commit/c6cb5823b6ce1ff63457f8c145529624320e2f87) | [App quality workflow #282](https://github.com/conz20/Brightdesk-Planner/actions/runs/46255968612) and [README freshness #251](https://github.com/conz20/Brightdesk-Planner/actions/runs/46255968584) passed. No installer workflow ran for this head. |
| To Do | [PR #27](https://github.com/conz20/Brightdesk-To-Do/pull/27) | [`f601269d28eea3427a94fd87b91001d5382267b7`](https://github.com/conz20/Brightdesk-To-Do/commit/f601269d28eea3427a94fd87b91001d5382267b7) | [App quality workflow #282](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46255976439) and [README freshness #253](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46255976462) passed. No installer workflow ran for this head. |
| Workspace | [PR #31](https://github.com/conz20/Brightdesk-Workspace/pull/31) | [`d4f54b8efaa1a5ca487196cd8885de58f1d796fe`](https://github.com/conz20/Brightdesk-Workspace/commit/d4f54b8efaa1a5ca487196cd8885de58f1d796fe) | [App quality workflow #288](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46255992874) and [README freshness #251](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46255992908) passed. No installer workflow ran for this head. |

The successful source-quality checks do not mean the installers were built. In the five installer-workflow runs (Pages, Sheets, Decks, Database and Forms), the installer-matrix and release jobs were skipped and no artifacts were uploaded. Planner, To Do and Workspace have no installer workflow for these heads. Notes and Lists did not execute product tests; their source-test results remain unverified.

No desktop visual review, packaged-installer test or release publication has been completed for this icon work. The separate asset-approval requirement is also outstanding: `assets/manifest.json` remains intentionally empty. Keep all ten PRs as drafts until current-head CI is complete, the broader UI diffs are reviewed, desktop visual and installer verification are completed, and explicit asset redistribution/bundling approval is recorded.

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

The ten embedded `src/index.html` files currently reference `assets/brand/brightdesk-suite-mark.svg` in their brand header. All 20 embedded package/renderer mark files currently share the same Git blob `338f922d29f7d5e333993ed4ee9d4bbf792ec3ea`. This monorepo state is not identical to the separately maintained product repositories; do not assume a file or UI change in one copy automatically updates the other.

The Suite also has ten product icons in each of `assets/icons/` and `src/assets/icons/`. All 20 files were checked against the ten canonical `Brightdesk-Assets/assets/product-icons/` SVGs: every matching product file is byte-for-byte identical. The Suite's `tests/app-icons.test.js` covers its ten-product catalogue/icon mapping, renderer navigation, and native icon preparation. These shared Suite copies are aligned with the canonical product artwork; the standalone product repositories still require their separate PR review and merge gates.

## Brightdesk Help / Wiki

`Brightdesk-Wiki/docs/favicon.svg` is the Help website favicon and the 36 × 36 mark shown in the shared Help-site header. Its Git blob is `4cc02df2b7e73ee3ced723321545c21cf2d45e7b`; it is a Help-site identity asset, not the Suite's native mark or the standalone product mark. Preserve it as a separate website asset unless a deliberate Help-brand decision changes it.

The Wiki maintains a separate 128 × 128 documentation icon pack under `Brightdesk-Wiki/assets/icons/`. Its ten public guide copies under `docs/assets/images/product-icons/` are byte-for-byte identical to their matching source SVGs. The Help homepage and product-guide content use these documentation illustrations. The Wiki's own `assets/icons/README.md` defines their 128 × 128 use, accessible labels and publication rules.

All ten Wiki icon files are different Git blobs from the current 256 × 256 canonical product icons in `Brightdesk-Assets/assets/product-icons/`. This is a separate Help illustration set, not a missing or corrupt copy: do not silently replace it with installed-app artwork. Keep the Help documentation visuals and the ten desktop application icons as separate asset roles unless the owner deliberately approves a website redesign or icon migration.

Brightdesk-Wiki is the separate customer Help website, not an eleventh customer application. Its favicon and 128 × 128 guide icons belong to the website; they are not installer assets and do not change the fixed ten-product scope.

## Repositories with no matching logo or icon paths

The 29 November 2026 live recheck enumerated each of these repositories' complete, non-truncated `main` trees and again found zero paths matching the logo/brand/favicon/icon audit terms in all 15 repositories.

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

The four standalone renderer gaps identified above are addressed in the Lists, Planner, To Do and Workspace product-icon implementation branches. Each branch copies that product's existing mark into `src/assets/brand/brightdesk-mark.svg`, uses the local SVG for the sidebar and favicon, adds a focused regression test, and documents the renderer asset in the root README. The mark copy remains inside the current `src/**/*` packaging rule; existing mark artwork and product preview icons remain unchanged.

These are the same four product-icon PRs listed in the ten-product status table above, not separate mark-only PRs. A live current-head comparison confirms each of the four added mark files is byte-for-byte identical to its original `assets/branding/mark.svg` source. The changed-file lists for all four PRs also contain the ten local product SVGs. Their latest exact-head CI status is recorded in the ten-product table. Source-level regression tests and CI do not prove visual correctness in a packaged installer; desktop visual review and packaged-installer verification remain separate checks.

### Mark source variation — owner decision recorded 29 November 2026

Lists and Planner use mark blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`, byte-for-byte identical to the shared-library standalone mark and the mark used by Pages/Sheets. To Do and Workspace use a second, mutually identical mark, blob `3e84734f191fab9858541d53060211d4359aa107`. Both files use the same 160 × 160 canvas, navy rounded-square base and four-panel arrangement, but their geometry differs: the Lists/Planner/shared variant uses a cyan-to-violet upper-left gradient and rounded outer corners on the upper-right and lower-right panels; the To Do/Workspace variant uses a solid `#53C8E8` upper-left fill and square-corner upper-right and lower-right panels. The lower-left panel path is unchanged. The four original product mark files were added on 4 November 2026 in separate commits titled “Add Brightdesk brand mark”.

**Owner decision — 29 November 2026:** retain both existing standalone mark variants exactly as they are. Do not recolour, reshape, replace, normalize or consolidate either source. The Suite also has a secondary gradient mark (blob `77e44ebf54fdfae670952bec2a389a647bf58ce7`) and a separate native Suite mark (blob `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd`). This decision concerns artwork appearance only; it does not grant redistribution, customer-installer bundling or release approval.

The four mark/favicon renderer fixes are included in the same product-icon PRs listed above for Lists (#31), Planner (#29), To Do (#27) and Workspace (#31). The current changed-file lists for all four PRs include both `src/assets/brand/brightdesk-mark.svg` and the ten local product SVGs. These are combined implementation PRs, not a second set of four separate PRs. The current copied mark blob SHAs match their originals exactly: Lists/Planner `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`; To Do/Workspace `3e84734f191fab9858541d53060211d4359aa107`. The owner's appearance decision is settled: retain both existing variants unchanged. Keep these PRs unmerged until current-head CI, broader UI review, desktop visual review and separate asset/installer approval are complete.



## Standalone product-window review — 29 November 2026

A read-only source review of all ten current product-icon PR heads found two additional layout consistency items. This review did not modify any product code.

### Shared product-window shell and scrolling risk

The Pages, Sheets, Decks, Database, Forms, Planner, To Do and Workspace PR heads all contain the same `src/product-window.css` file (Git blob `bb50717f63e8e58143c70b8ee674dc6dc3f40a9d`). Each of these eight renderer branches adds or uses the `is-product-window` class and the product-window sidebar toggle.

In that shared stylesheet, the standalone page, `.main` and `.workspace` are constrained to the window height and use `overflow: hidden`. The specialised work areas for Pages, Sheets and Decks have their own scrolling rules (`.editor`, `.sheet-wrap` and `.slide-wrap`). However, the long-content panels used by To Do, Forms, Planner, Database and Workspace — `.todo-content`, `.forms-main`, `.planner-main`, `.database-main` and `.workspace-main` — do not define a bounded vertical scroll area or an `overflow-y: auto` rule in the reviewed product CSS. Their enclosing product workspace is also constrained by the hidden-overflow shell.

This is a **source-level scrolling risk**: content that becomes taller than the standalone window may be clipped instead of remaining vertically reachable. It has not been confirmed by launching the products, so it must not be described as a reproduced runtime bug. The existing table scrollers and Planner board's horizontal scroller do not, by themselves, prove that the surrounding work areas can scroll vertically. The current product-window shell tests cover launch flags, shell CSS, sidebar widths and accessibility labels, but do not test long-content scrolling.

Before merging the affected product PRs, verify the real standalone windows with long content in each relevant workspace. Add regression coverage for vertical access and, if required, implement a consistent scroll container for the affected work areas. Keep the same shared-shell fix in all eight repositories if a common change is approved.

### Notes and Lists standalone-window consistency

Notes and Lists also support the standalone launch argument: their Electron main process passes a `--brightdesk-app=` argument, their preload parses it, and their renderer uses `launchAppId` to select and restrict the launched product. Their current PR heads do **not** add or load `src/product-window.css`, do not apply the `is-product-window` document class, and do not add the standalone sidebar toggle found in the other eight PR heads.

Consequently, eight of the ten product PRs use the shared collapsible standalone window shell, while Notes and Lists retain their existing standalone page layout. This may be intentional, but no product PR review or owner decision confirming that difference was found. Decide whether Notes and Lists should adopt the same shell or whether their distinct layout is deliberate, and record that decision before treating the ten-product UI as consistent.

### Review boundaries

This was a source and test review only. No Electron app was launched, no screenshot was captured, no runtime scrolling or keyboard interaction was tested, and no product PR received a formal review submission. All ten product PRs remained open drafts at the time of this check. Notes and Lists still have no executed current-head test steps because their workflows failed before job steps began. Keep installer, visual-review and asset-rights approval gates separate from these source findings.

## Follow-up work identified by this audit

1. Preserve the documented Pages/Sheets standalone-product wordmark as a separate lockup from the full Brightdesk Office Suite wordmark. Do not reuse it for Suite identity or replace either source file without a separate brand decision.
2. Preserve the two approved existing standalone mark variants: the shared/Pages/Sheets/Lists/Planner version and the distinct To Do/Workspace version. Do not alter either SVG without a new explicit brand decision. This visual preservation decision does not approve redistribution or customer-installer bundling.
3. Complete the four standalone renderer mark/favicon fixes included in the Lists (#31), Planner (#29), To Do (#27) and Workspace (#31) product-icon PRs. These are the same combined PRs, not separate follow-ups. The four current mark copies have been verified byte-for-byte against their originals. Preserve both confirmed mark variants unchanged; keep the PRs unmerged until current-head CI, broader UI review, desktop visual review and separate asset/installer approval are complete.
4. Complete owner review and remaining verification for the ten-product icon PRs. All 100 local SVG copies across the ten current PR heads match the canonical Brightdesk-Assets product-icon files by Git blob SHA. Eight products have successful current-head product-quality and README checks. Pages' current-head product tests, README freshness and archive-sync checks all passed. Lists and Notes have failed workflows with no executed steps or retrievable logs, so their source-test results remain unverified. The current branch heads and run records are listed in the ten-product status table above. The original Notes PR #21 is closed as superseded and replaced by PR #47. The ten open PRs also contain broader sidebar/window-layout work, which must be reviewed rather than treated as part of artwork-only changes. Installer jobs were skipped or absent, no installers were produced, and desktop visual review remains outstanding. The shared approval manifest is still empty; do not approve bundling or merge these drafts until verification, visual review and explicit rights/redistribution/installer-bundling approval are complete.
5. Keep the two existing in-source renderer layouts documented: Pages/Sheets use `src/assets/brand/` and `src/assets/icons/`, while Decks/Notes/Database/Forms use `src/branding/` and `src/branding/icons/`. The four renderer-fix PRs use `src/assets/brand/` for the newly added brand mark. These paths are all under `src/`; avoid a bulk path migration unless a tested product requirement justifies it.
6. Keep `docs/source-asset-catalog.md` explicit that the library's `912e04...` wordmark is a historical 14 November Pages source snapshot, now linked to its exact source commit. Pages and Sheets current root wordmarks share the separate `8a89d2...` blob from 28 November. The two source identities are documented; preserve them as separate lockups.
7. Preserve the Help website's distinct favicon and its 128 × 128 documentation icon pack as website-only assets. They are not the canonical desktop application icons; do not overwrite or package them as application artwork without a separate owner decision.
8. Keep the shared asset approval manifest empty until exact rights, provenance, redistribution and bundling evidence is complete.
9. Review the shared standalone product-window shell in Pages, Sheets, Decks, Database, Forms, Planner, To Do and Workspace. Verify vertical scrolling in the long-content work areas; the current fixed-height, hidden-overflow shell has no explicit vertical scroll container for the To Do, Forms, Planner, Database and Workspace content panels. Treat this as an unconfirmed source-level risk until tested in a running desktop app.
10. Decide whether Notes and Lists should adopt the shared collapsible product-window shell or retain their different standalone layout. Both support standalone launch arguments, but their current PR heads do not load the shared shell, apply `is-product-window`, or add its sidebar toggle.

## Audit method and evidence boundary

The audit enumerated recursive Git trees for all 28 repositories on their default `main` branches, then inspected the relevant wordmark, mark, HTML renderer, package `files` rules, native icon preparation references and existing logo PR history. The 29 November live recheck also inspected all ten current product-icon PR heads, compared all 100 local product SVG blob SHAs against the canonical ten Assets files, compared the four copied product mark files against their original sources, and checked the exact-head workflow/status records. It also checked the `build.files` package allowlists in all ten product PR heads and re-enumerated the 15 supporting repository trees. Paths and blob SHAs are repository evidence; renderer references and source-level checks do not establish successful visual rendering in a packaged installer.

No source artwork, application behaviour, manifest approval, native icon output or installer was changed by this register. Recheck the live paths and hashes before a later artwork migration.
