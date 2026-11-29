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

The Suite full wordmark and the shared-library wordmark are byte-for-byte identical. The Suite's native installer icon uses the separate `brightdesk-suite-mark.svg` source through `scripts/prepare-platform-icons.js`; it does not use the full wordmark as its native application icon. The same preparation script maps the ten native product icon inputs to their matching `src/assets/icons/` SVGs; all ten files were rechecked against `Brightdesk-Assets/assets/product-icons/` and each Git blob matched exactly.

The Suite Home renderer deliberately does not display the Suite mark as a repeated Home-navigation logo. The mark is used for native application identity. This separation is covered by the Suite app-icon regression test. The Suite shell applies its separate 76 px desktop navigation rail with `body.suite-navigation` and the matching CSS rule; this is not the 192 px sidebar used inside standalone product workspaces.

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

The ten product-icon implementation pull requests now carry the canonical product SVGs into their respective standalone app branches. Each branch maps the product IDs to local SVG files and uses the shared lookup for the App Centre and cross-product navigation. All ten exact PR-head `package.json` configurations were checked: each includes `src/**/*` in the Electron Builder `files` allow-list, so the local `src/app-icons.js` registry and `src/assets/product-icons/` are included in the app payload. The four mark-fix PRs also keep their local `src/assets/brand/brightdesk-mark.svg` files under that same rule. Lists, Planner, To Do and Workspace also retain their native `native/brightdesk_engine.node` file entry. The ten SVG files were checked against the canonical copies in `Brightdesk-Assets/assets/product-icons/`; each matched its source Git blob byte-for-byte. All ten current `src/app-icons.js` registries were also checked: each maps exactly ten customer products, with no Brightdesk-AI entry; the internal `slides` and `loop` IDs map to `decks.svg` and `workspace.svg` respectively. A separate static wiring review confirms all ten `src/index.html` entry points load `app-icons.js`, and all ten `src/app.js` files set App Centre-card and product-navigation image sources through `window.BrightdeskProductIcons.getProductIconPath(id)`. In all ten entry points, the `app-icons.js` script tag appears before the `app.js` script tag. For Lists, Planner, To Do and Workspace, the same PRs also carry the local corporate-mark and favicon fixes described below.

The branch SHAs below are the exact PR heads checked. A live recheck on 29 November 2026 confirms the ten current product-icon implementation entries are covered by ten open draft PRs: nine original PRs plus the replacement Notes PR #47. The old Notes PR #21 is closed as superseded. Eight product heads have successful source/product-quality and README checks. **Lists PR #31:** app-quality workflow #295 and README workflow #263 were retried; both attempts again returned `runner_id: 0`, an empty runner name and zero steps. **Notes PR #47:** the correct exact-head workflow references are product workflow #317 and README workflow #241 (not #921/#630); both were retried and again failed before executing any step, each with `runner_id: 0`, an empty runner name and an empty step list. These are hosted-runner allocation failures, not product test failures. Job logs are unavailable. The owner authorised paid Actions overage in chat, but the account's billing page shows US$12.00 / US$12.00 included compute used, 0.5 GB / 0.5 GB included storage used, US$0.00 billable usage after discounts, and a reset in two days. No additional paid usage or billing-setting change has been enabled. Do not retry until included capacity resets or Actions budget/payment configuration is explicitly confirmed; do not use a self-hosted or personal-device runner. Notes' replacement branch is based on current `main`, one commit ahead and zero behind; it carries all ten product SVGs, the local icon registry, App Centre/navigation wiring, 192 px desktop rail, regression tests, README documentation and hosted-only runner corrections while preserving newer main-branch work. The Notes replacement has no executed CI checks and no installer verification. Five earlier installer workflows (Pages, Sheets, Decks, Database and Forms) passed their source-test jobs, but their installer-matrix and release jobs were skipped; no installer artifacts were produced. Desktop visual review, installer verification and separate asset approval remain outstanding.

| Product | Pull request | Exact head checked | Latest verification |
| --- | --- | --- | --- |
| Pages | [PR #122](https://github.com/conz20/Brightdesk-Pages/pull/122) | [`cf1b75f2aa6490efded64e2853c17d2616db971c`](https://github.com/conz20/Brightdesk-Pages/commit/cf1b75f2aa6490efded64e2853c17d2616db971c) | Product tests passed in [workflow #921](https://github.com/conz20/Brightdesk-Pages/actions/runs/46232685847); [README freshness #630](https://github.com/conz20/Brightdesk-Pages/actions/runs/46232685923) and [archive sync #98](https://github.com/conz20/Brightdesk-Pages/actions/runs/46232685948) also passed. Installer-matrix and release jobs were skipped; no artifacts were produced. |
| Sheets | [PR #23](https://github.com/conz20/Brightdesk-Sheets/pull/23) | [`71b71e96f481c4bcc0442ab25cc5e89f097d7877`](https://github.com/conz20/Brightdesk-Sheets/commit/71b71e96f481c4bcc0442ab25cc5e89f097d7877) | Product tests, release preflight and npm audit passed in [workflow #538](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46232716396); [README freshness #451](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46232716395) passed. Installer-matrix and release jobs were skipped; no artifacts were produced. |
| Decks | [PR #21](https://github.com/conz20/Brightdesk-Decks/pull/21) | [`496cb51eb178ab616ef3e4085fec533061802720`](https://github.com/conz20/Brightdesk-Decks/commit/496cb51eb178ab616ef3e4085fec533061802720) | Product tests, release preflight and npm audit passed in [workflow #620](https://github.com/conz20/Brightdesk-Decks/actions/runs/46232721069); [README freshness #560](https://github.com/conz20/Brightdesk-Decks/actions/runs/46232721056) passed. Installer-matrix and release jobs were skipped; no artifacts were produced. |
| Notes | [PR #47](https://github.com/conz20/Brightdesk-Notes/pull/47) | [`f1d0ae44899b90d4717cdb113b49a30b14f4918c`](https://github.com/conz20/Brightdesk-Notes/commit/f1d0ae44899b90d4717cdb113b49a30b14f4918c) | Replacement PR based directly on current `main`; one commit ahead and zero behind. All ten local SVG Git blob SHAs match the Brightdesk-Assets sources. [Product workflow #317](https://github.com/conz20/Brightdesk-Notes/actions/runs/46246068837) and [README workflow #241](https://github.com/conz20/Brightdesk-Notes/actions/runs/46246068897) were retried; both attempts failed before running a step with `runner_id: 0`, empty runner name and no steps. This is a hosted-runner allocation failure, not a test failure. CI, desktop visual review and installer verification remain outstanding. The old PR #21 is closed as superseded. |
| Database | [PR #21](https://github.com/conz20/Brightdesk-Database/pull/21) | [`1e86e46d2959aaba4d86294f9993ea045e62ae72`](https://github.com/conz20/Brightdesk-Database/commit/1e86e46d2959aaba4d86294f9993ea045e62ae72) | Product tests, release preflight and npm audit passed in [workflow #303](https://github.com/conz20/Brightdesk-Database/actions/runs/46232737476); [README freshness #224](https://github.com/conz20/Brightdesk-Database/actions/runs/46232737480) passed. Installer-matrix and release jobs were skipped; no artifacts were produced. |
| Forms | [PR #21](https://github.com/conz20/Brightdesk-Forms/pull/21) | [`55b42c8aee61fc513a95abb2c25c416c8147ac0f`](https://github.com/conz20/Brightdesk-Forms/commit/55b42c8aee61fc513a95abb2c25c416c8147ac0f) | Product tests, release preflight and npm audit passed in [workflow #295](https://github.com/conz20/Brightdesk-Forms/actions/runs/46232740976); [README freshness #225](https://github.com/conz20/Brightdesk-Forms/actions/runs/46232741045) passed. Installer-matrix and release jobs were skipped; no artifacts were produced. |
| Lists | [PR #31](https://github.com/conz20/Brightdesk-Lists/pull/31) | [`388fbf2a761d9269350f3690fddee871310b71ab`](https://github.com/conz20/Brightdesk-Lists/commit/388fbf2a761d9269350f3690fddee871310b71ab) | [App quality workflow #295](https://github.com/conz20/Brightdesk-Lists/actions/runs/46228266078) and [README freshness #263](https://github.com/conz20/Brightdesk-Lists/actions/runs/46228266076) were retried; both attempts again failed before executing a step. Full job metadata records the `ubuntu-latest` label, `runner_id: 0`, empty runner name and `steps: []` for each; logs are unavailable. No code test or README assertion ran. This is a private hosted-runner allocation/capacity blocker, not evidence of a code failure. The owner authorised paid Actions overage in chat, but the account currently shows included compute and storage fully consumed, US$0.00 billable usage after discounts, and a reset in two days. No additional paid usage has been enabled. Do not retry until included capacity resets or Actions budget/payment configuration is explicitly confirmed; do not use a self-hosted or personal-device runner. |
| Planner | [PR #29](https://github.com/conz20/Brightdesk-Planner/pull/29) | [`e207494d7cf04d9151a1e3f2597faac86f7a076c`](https://github.com/conz20/Brightdesk-Planner/commit/e207494d7cf04d9151a1e3f2597faac86f7a076c) | Rust format/lint/tests/native build and app quality checks passed in [workflow #269](https://github.com/conz20/Brightdesk-Planner/actions/runs/46233079767); [README freshness #238](https://github.com/conz20/Brightdesk-Planner/actions/runs/46233079751) passed. No installer/release workflow ran for this PR head. |
| To Do | [PR #27](https://github.com/conz20/Brightdesk-To-Do/pull/27) | [`c654b5bcca8cea456281f26713b3f18c55478f79`](https://github.com/conz20/Brightdesk-To-Do/commit/c654b5bcca8cea456281f26713b3f18c55478f79) | Rust/native and app quality checks passed in [workflow #269](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46233084818); [README freshness #240](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46233084806) passed. No installer/release workflow ran for this PR head. |
| Workspace | [PR #31](https://github.com/conz20/Brightdesk-Workspace/pull/31) | [`7e2518788343799e8b3ba451faa8e7196a493377`](https://github.com/conz20/Brightdesk-Workspace/commit/7e2518788343799e8b3ba451faa8e7196a493377) | Rust/native and app quality checks passed in [workflow #275](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46233089645); [README freshness #238](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46233089614) passed. No installer/release workflow ran for this PR head. |

These are exact-head workflow results for the listed PR commits. Source-test/quality success is not packaged-installer success. Installer-matrix and release jobs were explicitly skipped in the five installer-workflow runs, and no artifacts were uploaded. Lists' outcomes remain unverified because its failed jobs have no recorded steps and logs were not retrievable; Notes has no current-head workflow evidence. No desktop visual review, packaged-installer test or release publication has been completed for this icon work. Keep all ten PRs as drafts pending the outstanding integration, CI, desktop visual review, owner review and separate asset-approval requirements.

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


## Embedded Suite mark mismatch — owner review required

A direct SVG blob and renderer-reference check found a separate mark inside the ten embedded product folders in `Brightdesk-suite`:

- Each `Brightdesk-suite/Brightdesk-<product>/src/assets/brand/brightdesk-suite-mark.svg` renderer file has blob `338f922d29f7d5e333993ed4ee9d4bbf792ec3ea`.
- Each corresponding `Brightdesk-suite/Brightdesk-<product>/assets/branding/brightdesk-suite-mark.svg` package/source file has the same blob `338f922d29f7d5e333993ed4ee9d4bbf792ec3ea`.
- All ten embedded product `src/index.html` renderers reference the renderer copy as their header image.
- The embedded SVG is a 512 × 512 dark rounded tile with layered blue and teal document panels forming a forward-moving letter B. Its SVG title is “Brightdesk”; its description calls it a layered-document mark.
- This is **not** the same artwork as the Suite's documented four-panel standalone mark at `Brightdesk-suite/src/assets/brand/brightdesk-suite-mark.svg`, blob `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd` (160 × 160), or the Suite secondary mark at `src/assets/brand/brightdesk-mark.svg`, blob `77e44ebf54fdfae670952bec2a389a647bf58ce7`.

The same filename is therefore used for two different SVG designs in the monorepo. The Suite's `scripts/prepare-platform-icons.js` points to the top-level four-panel mark for the Suite native icon; the embedded product header points to the separate 512 × 512 layered-B graphic. In each embedded product's `electron-builder.app.config.js`, `files` includes `src/**/*`, so the renderer copy under `src/assets/brand/` is included in the packaged app; `src/index.html` uses it for both the product header and the Product Centre hero. The matching root-level copy under `assets/branding/` is outside that `src/**/*` allow-list and is not included by this product config. This confirms that the layered-B graphic is present in the packaged renderer payload, but it does not establish what a final running installer displays after all packaging and visual checks.

**Action:** leave all embedded SVG files and HTML references unchanged pending a separate owner decision. Do not silently replace the 512 × 512 design with the four-panel mark, and do not infer that the 512 × 512 design is an approved replacement. Confirm which artwork is intended for the embedded product header before proposing a migration. This review does not approve redistribution or customer-installer bundling.

## Brightdesk Help / Wiki

`Brightdesk-Wiki/docs/favicon.svg` is the Help website favicon. The site also stores the ten product icons under `Brightdesk-Wiki/assets/icons/` and article-ready copies under its documentation asset directories.

Brightdesk-Wiki is the separate customer Help website, not an eleventh customer application. Its favicon is a website identity asset; the ten icons remain product identifiers. Keep Help website artwork and application packaging responsibilities distinct.

### Open Brightdesk Help redesign PR #8 review — 29 November 2026

[Brightdesk-Wiki PR #8](https://github.com/conz20/Brightdesk-Wiki/pull/8) changes the Help social preview artwork and its description but does not change `docs/favicon.svg` or the `/favicon.svg` reference used by the browser and Help header. The new social SVG (blob `58cd4e66b2b21f452b1e59869ea16b35fe5a8e78`) uses the existing four-panel Brightdesk visual language; the live favicon remains blob `4cc02df2b7e73ee3ced723321545c21cf2d45e7b`.

The PR's exact head `520998c74762b9bfcf438f39e057db73229613c2` passed [Help quality workflow #581](https://github.com/conz20/Brightdesk-Wiki/actions/runs/46072849631). Its job ran the source tests, Markdown-link check and Jekyll build; its generated-output audit reported **12 approved customer pages and 37 static files**, including exactly ten guide icons. This is a successful static-output check, not a live deployment or a visual review of running products.

The PR remains open and draft, and its branch is **48 commits ahead / 5 behind** current `main`. It removes Everyday Help and Technical Documentation from the public navigation/output, limiting the live customer site to the home page, Suite guide and ten product guides. That conflicts with the owner's established Help structure, which calls for Everyday Help and Technical Documentation as two separate, connected sections. Do not merge this PR as-is; reconcile the content scope and navigation before further visual sign-off.

The PR README also says all 27 Brightdesk repositories must remain private. That statement is stale: the current portfolio inventory is 28 repositories, with 13 public and 15 private. Correct the README's portfolio statement before relying on it as current policy evidence. No Wiki source, favicon, hosting setting or deployment was changed by this audit.


### Help favicon source comparison

The live Help layout uses `docs/favicon.svg` both as the browser SVG favicon and as the small brand mark beside “Brightdesk Help”. Its blob is `4cc02df2b7e73ee3ced723321545c21cf2d45e7b`. Removing only SVG title/description and accessibility-label metadata for comparison shows its visible SVG artwork is identical to the Suite native mark source `src/assets/brand/brightdesk-suite-mark.svg` (blob `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd`). The Help file changes the accessible title/description to “Brightdesk” and the Help-specific description. It is not byte-identical to the shared standalone mark blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`, whose geometry is a distinct approved variant. No favicon artwork replacement is indicated by this comparison.

### Separate 128 × 128 Help-guide illustration set

The Help/Wiki repository maintains a second, separate set of ten product illustrations:

- `Brightdesk-Wiki/assets/icons/` contains one SVG for each of the ten customer products. Its README describes a consistent 128 × 128 view box and calls this an original Brightdesk product icon pack.
- The ten files are mirrored byte-for-byte in `docs/assets/images/product-icons/`; Git blob SHAs for each matching pair are identical.
- All ten product guide pages in `docs/products/` use the matching file from `docs/assets/images/product-icons/` at the top of the guide.
- These are not byte-for-byte copies or format conversions of the canonical 256 × 256 application icons in `Brightdesk-Assets/assets/product-icons/`. For example, the Help Pages icon is a pale document-page illustration; the application Pages icon is a blue glass-style icon. The Help To Do icon is a daily checklist illustration; the application To Do icon is a different green application symbol.

The Help files are used as supporting guide artwork, not as application-shell icons or installer assets. Keep them recorded as a separate documentation illustration set. The existing README's accessibility guidance (use next to visible product text and avoid duplicate alt text) remains relevant. No artwork has been replaced or approved for redistribution by this audit. Any future decision to unify the guide and application icon families should be made explicitly and then applied across all ten guide pages together.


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

The four standalone renderer gaps identified above are addressed in the Lists, Planner, To Do and Workspace product-icon implementation branches. Each branch copies that product's existing mark into `src/assets/brand/brightdesk-mark.svg`, uses the local SVG for the sidebar and favicon, adds a focused regression test, and documents the renderer asset in the root README. The mark copy remains inside the current `src/**/*` packaging rule; existing mark artwork and product preview icons remain unchanged.

These are the same four product-icon PRs listed in the ten-product status table below, not separate mark-only PRs. The changed-file lists for all four contain the local mark and all ten product SVG assets. Their current exact-head CI status is recorded in the ten-product table. Source-level regression tests and CI do not prove visual correctness in a packaged installer; desktop visual review and packaged-installer verification remain separate checks.

### Mark source variation — owner decision recorded 29 November 2026

Lists and Planner use mark blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`, byte-for-byte identical to the shared-library standalone mark and the mark used by Pages/Sheets. To Do and Workspace use a second, mutually identical mark, blob `3e84734f191fab9858541d53060211d4359aa107`. Both files use the same 160 × 160 canvas, navy rounded-square base and four-panel arrangement, but their geometry differs: the Lists/Planner/shared variant uses a cyan-to-violet upper-left gradient and rounded outer corners on the upper-right and lower-right panels; the To Do/Workspace variant uses a solid `#53C8E8` upper-left fill and square-corner upper-right and lower-right panels. The lower-left panel path is unchanged. The four original product mark files were added on 4 November 2026 in separate commits titled “Add Brightdesk brand mark”.

**Owner decision — 29 November 2026:** retain both existing standalone mark variants exactly as they are. Do not recolour, reshape, replace, normalize or consolidate either source. The Suite also has a secondary gradient mark (blob `77e44ebf54fdfae670952bec2a389a647bf58ce7`) and a separate native Suite mark (blob `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd`). This decision concerns artwork appearance only; it does not grant redistribution, customer-installer bundling or release approval.

The four mark/favicon renderer fixes are included in the same product-icon PRs listed above for Lists (#31), Planner (#29), To Do (#27) and Workspace (#31). The current changed-file lists for all four PRs include both `src/assets/brand/brightdesk-mark.svg` and the ten local product SVGs. These are combined implementation PRs, not a second set of four separate PRs. Each copies its product's existing mark without changing the source artwork. The owner's appearance decision is settled: retain both existing variants unchanged. Keep these PRs unmerged until current-head verification, desktop visual review and separate asset/installer approval are complete.



## Product navigation layout review — 29 November 2026

The current shared navigation contract is defined in `Brightdesk-Design-System/css/product-window.css` and its README. It specifies **232 px expanded navigation** at 1008 px and wider, and a **76 px compact icon rail** between 641 px and 1007 px inside standalone desktop product windows. The stylesheet uses `html.is-product-window .sidebar` and `.sidebar.is-compact`, so a generic `.sidebar{width:192px}` rule is not the correct substitute. Compact labels remain available to assistive technology. Brightdesk remains desktop-only; no mobile app or mobile navigation mode is supported.

The Suite Home navigation is a separate **76 px** rail. The Suite's product-workspace navigation and the six domain-specific sidebars inside product workspaces are separate layout contexts; do not confuse them with the standalone product-window shell.

### Verified integration status

Eight public product branches now contain the canonical standalone product-window shell: Pages plus Sheets, Decks, Database, Forms, Planner, To Do and Workspace. Seven of those branches have successful exact-head product and README checks. Pages has the source integration, but the latest branch head has no returned product/README workflow result and remains 5 commits behind current `main`. The two private products, Notes and Lists, remain unchanged and are still blocked by private Actions capacity.

The seven product-window stylesheet copies are byte-for-byte identical to the Design System source blob `bfb2750b8266e99a5d3119a4b304fca1c07fadf3`. Each loads the stylesheet after `motion.css`, gives the existing outer sidebar the `sidebar-nav` ID, adds an accessible expand/collapse button, applies `is-product-window` only for a validated standalone `launchAppId`, and synchronises `is-compact` at the 1007 px breakpoint. A base `.sidebar-toggle{display:none}` rule keeps the button hidden in the Suite/manager view; the product-window stylesheet displays it only within standalone product-window mode. Existing Electron launch arguments, preload validation and product selection logic are preserved.

| Product | Current product-icon PR | Product-window integration | Exact-head verification |
| --- | --- | --- | --- |
| Pages | [#122](https://github.com/conz20/Brightdesk-Pages/pull/122) | Source shell integrated; stylesheet matches canonical source. The README's old 192 px outer-rail statement was corrected. Branch is 22 commits ahead / 5 behind current `main`; archive-diagnostic and README changes still need reconciliation. | No exact-head product or README workflow is currently returned for head `4b0a7049d8e8377b61c1f3d2f5f8a989921045aa`. Keep unverified. |
| Sheets | [#23](https://github.com/conz20/Brightdesk-Sheets/pull/23) | Canonical 232/76 shell, accessible toggle, standalone-only runtime, six matching 192 px inner workspace columns and narrow reflow integrated. | Product tests passed in [workflow run](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46254723996); README freshness passed in [run](https://github.com/conz20/Brightdesk-Sheets/actions/runs/46254723998). |
| Decks | [#21](https://github.com/conz20/Brightdesk-Decks/pull/21) | Canonical 232/76 shell, accessible toggle, standalone-only runtime, six matching 192 px inner workspace columns and narrow reflow integrated. | Product tests passed in [workflow run](https://github.com/conz20/Brightdesk-Decks/actions/runs/46254729574); README freshness passed in [run](https://github.com/conz20/Brightdesk-Decks/actions/runs/46254729579). |
| Notes | [#47](https://github.com/conz20/Brightdesk-Notes/pull/47) | No shell update. Keep the existing icon implementation and wait for private Actions capacity before updating this private branch. | Private product and README jobs still fail before executing any step (`runner_id: 0`, empty runner name and no steps). No product test or README assertion ran. |
| Database | [#21](https://github.com/conz20/Brightdesk-Database/pull/21) | Canonical 232/76 shell, accessible toggle, standalone-only runtime, six matching 192 px inner workspace columns and narrow reflow integrated. | Product tests passed in [workflow run](https://github.com/conz20/Brightdesk-Database/actions/runs/46254732742); README freshness passed in [run](https://github.com/conz20/Brightdesk-Database/actions/runs/46254732768). |
| Forms | [#21](https://github.com/conz20/Brightdesk-Forms/pull/21) | Canonical 232/76 shell, accessible toggle, standalone-only runtime, six matching 192 px inner workspace columns and narrow reflow integrated. | Product tests passed in [workflow run](https://github.com/conz20/Brightdesk-Forms/actions/runs/46254734952); README freshness passed in [run](https://github.com/conz20/Brightdesk-Forms/actions/runs/46254734962). |
| Lists | [#31](https://github.com/conz20/Brightdesk-Lists/pull/31) | No shell update. Keep the existing icon/mark implementation and wait for private Actions capacity before updating this private branch. | Private app-quality and README jobs still fail before executing any step (`runner_id: 0`, empty runner name and no steps). No product test or README assertion ran. |
| Planner | [#29](https://github.com/conz20/Brightdesk-Planner/pull/29) | Canonical 232/76 shell, accessible toggle, standalone-only runtime, six matching 192 px inner workspace columns and narrow reflow integrated. | App/Rust checks passed in [workflow run](https://github.com/conz20/Brightdesk-Planner/actions/runs/46254740338); README freshness passed in [run](https://github.com/conz20/Brightdesk-Planner/actions/runs/46254740350). |
| To Do | [#27](https://github.com/conz20/Brightdesk-To-Do/pull/27) | Canonical 232/76 shell, accessible toggle, standalone-only runtime, six matching 192 px inner workspace columns and narrow reflow integrated. | App/Rust checks passed in [workflow run](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46254742740); README freshness passed in [run](https://github.com/conz20/Brightdesk-To-Do/actions/runs/46254742773). |
| Workspace | [#31](https://github.com/conz20/Brightdesk-Workspace/pull/31) | Canonical 232/76 shell, accessible toggle, standalone-only runtime, six matching 192 px inner workspace columns and narrow reflow integrated. | App/Rust checks passed in [workflow run](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46254746907); README freshness passed in [run](https://github.com/conz20/Brightdesk-Workspace/actions/runs/46254746897). |

The seven public product branches all passed their exact-head product-window/inner-sidebar regression suites and README checks. The four Electron installer workflows for Sheets, Decks, Database and Forms skipped their installer-matrix and release jobs. No installer artifacts were produced or verified. Pages has not passed exact-head CI on its latest source update. Desktop visual review and packaged-installer verification remain outstanding for all ten products.
### Separate inner workspace sidebars

The six domain-specific sidebars (To Do, Lists, Forms, Planner, Database and Workspace) are separate from the outer standalone product-window rail. Their desktop workspace width is **192 px** at viewports 761 px and wider. At 760 px and below, the inner workspace grid stacks and its sidebar becomes fluid; this is a narrow content reflow, not a mobile application or mobile navigation mode.

The 192 px inner-sidebar rules and the responsive stacked state are now included in eight public product branches: Pages (#122), Sheets (#23), Decks (#21), Database (#21), Forms (#21), Planner (#29), To Do (#27) and Workspace (#31). Each branch also adds `tests/embedded-sidebar-layout.test.js`, which verifies all six matching sidebar/grid widths at desktop sizes and the narrow stacked layout. The current exact-head tests are running following the latest CSS/test commits.

The private Lists PR #31 and Notes PR #47 have not been updated because their private Actions capacity is exhausted. Their inner-sidebar CSS remains to be brought into line after the private runner allowance resets or eligible paid Actions capacity is explicitly configured.

Do not confuse these inner 192 px panels with the outer product-window navigation rail (232 px expanded / 76 px compact) or the Suite Home navigation rail (76 px). The inner-sidebar 192 px widths remain a separate design contract.
### Safe integration plan

1. Completed on eight public branches: the canonical 232/76 outer product-window shell, accessible toggle, standalone-only runtime, canonical stylesheet copy, inner six-panel 192 px desktop layout, responsive narrow inner-panel reflow, regression tests and README wording are now present on Pages, Sheets, Decks, Database, Forms, Planner, To Do and Workspace.
2. Remaining on the two private branches: apply the same proven shell and inner-sidebar work to Notes (#47) and Lists (#31) after included Actions capacity resets or eligible paid Actions configuration is explicitly confirmed. Do not use self-hosted or personal-device runners.
3. Complete the final exact-head test results for the latest inner-sidebar test additions. Keep all PRs as drafts until these checks pass.
4. Complete desktop visual review and packaged-installer verification for all ten products. Source/quality success does not prove installer visuals or native installer behaviour.
5. Reconcile Pages PR #122 with the five newer `main` commits before any merge. Keep the Suite's 76 px rail separate from standalone product-window dimensions.

The five older navigation PRs must not be merged as-is. They replace GitHub-hosted workflows with private self-hosted macOS runners. The To Do branch also duplicated the embedded-sidebar CSS rules. The eight public integrations were made directly on their current icon/mark destination PR branches; no workflow, runner, Electron launch or preload changes were copied. Notes and Lists remain pending because they are private and their Actions allowance is exhausted.

### Nine-product launch-path compatibility check

Before the shell integration, the nine separately maintained product PR heads were checked. All nine already passed their product ID from Electron `src/main.js` through the existing `--brightdesk-app=<product-id>` argument; each `src/preload.js` parsed and validated it and exposed `window.brightdesk.launchAppId`; and each `src/app.js` used it to select the requested product workspace. Those launch and preload paths were retained.

The seven public product branches (Sheets, Decks, Database, Forms, Planner, To Do and Workspace) now add the canonical shell without replacing their launch logic. The two private branches (Notes and Lists) still need the same UI integration after private Actions capacity is available. Pages remains the reference integration.

### Integration progress update — 29 November 2026

**This update supersedes the earlier integration-status table and safe-integration plan above.** The public product branches have now received the shared product-window integration. The private Notes and Lists branches remain pending.

The canonical stylesheet now includes one additional visibility safeguard: `html:not(.is-product-window) .sidebar-toggle` is hidden, while `html.is-product-window .sidebar-toggle` is displayed. This prevents the collapse control from appearing in Suite/manager mode. The updated canonical stylesheet blob is `bb50717f63e8e58143c70b8ee674dc6dc3f40a9d`.

Design System PR [#17](https://github.com/conz20/Brightdesk-Design-System/pull/17) now consolidates that rule, its regression test and the navigation-width documentation correction. It distinguishes the live Suite Home, Apps and Files 76 px rail from separate Suite management/workspace navigation and the standalone-product 232/76 shell. PR #17 is an open draft; the amended exact-head quality run [#46256494898](https://github.com/conz20/Brightdesk-Design-System/actions/runs/46256494898) passed. Duplicate PR #18 has been closed in favour of #17.

The exact canonical stylesheet blob `bb50717f63e8e58143c70b8ee674dc6dc3f40a9d` was copied to the following eight public product PR branches. Each branch now loads it after `motion.css`, adds the sidebar target and accessible collapse/expand button, activates `is-product-window` only when the validated standalone `launchAppId` exists, and synchronises the compact state at the 1007 px breakpoint. Each contains `tests/product-window-shell.test.js` for the shared shell and toggle isolation.

| Product | PR | Exact current head | Product test / README evidence | State |
| --- | --- | --- | --- | --- |
| Pages | [#122](https://github.com/conz20/Brightdesk-Pages/pull/122) | `b4edd621ce5d26885a3256f6e99bd0094f0c6f13` | No fresh PR-triggered product workflow result recorded on this exact head. The latest push-triggered maintenance workflow failed with zero jobs; it did not execute product tests. | Draft; mergeable=false due to base divergence |
| Sheets | [#23](https://github.com/conz20/Brightdesk-Sheets/pull/23) | `66ab2f9fa75ae0680a41f51bd692ab19750efad3` | Product test run #46256073582 passed; README run #46256073605 passed. | Draft; mergeable |
| Decks | [#21](https://github.com/conz20/Brightdesk-Decks/pull/21) | `a6b0b1f1e8c1ba47f6dff0bc11258689e3c89743` | Product test run #46256078395 passed; README run #46256078420 passed. | Draft; mergeable |
| Database | [#21](https://github.com/conz20/Brightdesk-Database/pull/21) | `ee216378593dfa4435524c57cf0b622cb1347a72` | Product test run #46256083890 passed; README run #46256083895 passed. | Draft; mergeable |
| Forms | [#21](https://github.com/conz20/Brightdesk-Forms/pull/21) | `176fc3f2a0ffff9cfba4d8949e73873048c8fffe` | Product test run #46255960550 passed; README run #46255960588 passed. | Draft; mergeable |
| Planner | [#29](https://github.com/conz20/Brightdesk-Planner/pull/29) | `c6cb5823b6ce1ff63457f8c145529624320e2f87` | App/Rust quality run #46255968612 passed; README run #46255968584 passed. | Draft; mergeable |
| To Do | [#27](https://github.com/conz20/Brightdesk-To-Do/pull/27) | `f601269d28eea3427a94fd87b91001d5382267b7` | App/Rust quality run #46255976439 passed; README run #46255976462 passed. | Draft; mergeable |
| Workspace | [#31](https://github.com/conz20/Brightdesk-Workspace/pull/31) | `d4f54b8efaa1a5ca487196cd8885de58f1d796fe` | App/Rust quality run #46255992874 passed; README run #46255992908 passed. | Draft; mergeable |

For Sheets, Decks, Database and Forms, the desktop installer matrix and release jobs were skipped. No installer artifact or platform installation was verified by this work. Planner, To Do and Workspace passed source-level tests only; that is not installer verification. Pages has no fresh product test result for the latest head. Do not treat any of these checks as desktop visual sign-off or installer acceptance.

The obsolete sidebar drafts on Pages (#50), Planner (#11), To Do (#10) and Workspace (#10) are now closed as superseded by their current product PRs. Their self-hosted-runner workflow edits were not carried forward. Lists #10 is the only legacy sidebar draft still open; Lists #31 remains the intended replacement but still needs the outer product-window shell and 192 px inner-sidebar implementation. Keep Lists #10 unmerged because it contains self-hosted-runner changes, and defer pushing the replacement until private Actions capacity is available. Notes' older #21 was already closed as superseded by #47.

The private [Notes PR #47](https://github.com/conz20/Brightdesk-Notes/pull/47) and [Lists PR #31](https://github.com/conz20/Brightdesk-Lists/pull/31) remain unchanged and have not received the product-window shell. Their earlier private Actions attempts failed before any job steps ran. Do not push to either private branch until included hosted Actions capacity resets or valid account-level paid Actions configuration is confirmed. Do not use personal or self-hosted runners.

The six domain-specific inner-workspace sidebars are implemented as 192 px desktop columns at 761 px and wider in all eight public product PR branches. Their `tests/embedded-sidebar-layout.test.js` files verify all six app-grid/sidebar pairs and confirm the panes stack at 760 px and below. The seven current public product test runs passed this regression; Pages has no fresh test result on its latest head, so its copy remains unverified at that head. These are source-level layout assertions, not screenshot-based visual sign-off. The Suite monorepo still has different widths on `main` (To Do 205 px, Lists 230 px, Forms 220 px, Planner 220 px, Database 225 px, Workspace 245 px); aligning those embedded copies requires a separate Suite PR. The outer individual-product shell alone uses 232 px expanded / 76 px compact. No artwork, asset approval, manifest, or installer-bundling decision was changed.

### Suite navigation documentation conflict

The standalone-product design system README says the Suite uses a fixed **192 px labelled rail**, while the current Suite README, Home artwork and runtime class `body.suite-navigation` describe and apply a **76 px Home / Apps / Files rail**. The Suite stylesheet applies the 76 px rule when `suite-navigation` is active. This is a documentation/contract mismatch between the Design System and the live Suite source. Do not treat the Design System sentence or old Suite PR #97 as approval to change the current Suite rail; reconcile the shared documentation with the live Suite design before changing either.

The Pages source has a separate 192 px non-product-window shell rule for its product-manager mode, while individual product windows use the 232/76 product-window shell. Do not conflate that manager shell with the main Suite Home rail.

### Design System navigation contract correction — 29 November 2026

The stale Design System README sentence claiming a 192 px Suite rail has been corrected in [Brightdesk-Design-System PR #17](https://github.com/conz20/Brightdesk-Design-System/pull/17). It now distinguishes:

- Suite Home, Apps and Files: a fixed 76 px rail.
- Standalone product windows: 232 px expanded / 76 px compact.
- Six task-navigation panes inside product workspaces: a separate 192 px desktop column, stacking above content at narrow widths.

The PR adds `tests/navigation-width-contract.test.mjs` and now also includes the canonical product-only toggle visibility rule in `css/product-window.css` plus `tests/product-window-shell.test.mjs`. The earlier quality workflow [#55](https://github.com/conz20/Brightdesk-Design-System/actions/runs/46254992595) passed before the added toggle change. The consolidated current head is `c0b01e31a3c993a9ea7037684b49fb1d1c671eb2`; its exact-head quality workflow [#46256494898](https://github.com/conz20/Brightdesk-Design-System/actions/runs/46256494898) passed. PR #17 remains open and draft; no Design System change is merged yet.

The live Suite source confirms the 76 px Home/Apps/Files rail. Its six embedded contextual workspace sidebars still have different source widths on `main` (To Do 205 px, Lists 230 px, Forms 220 px, Planner 220 px, Database 225 px, Workspace 245 px). The eight public standalone product PR branches have now aligned their corresponding inner sidebars to 192 px and added regression coverage. A separate Suite-monorepo implementation is still required to bring the embedded Suite copies into that same 192 px contract. Do not claim the Suite's embedded inner sidebars are already aligned.


### Pages PR #122 base-advance review

Pages PR #122's original base `824309bd498c70f8d0a1f11da4c8aa867146ae80` is five commits behind current `main`. The five intervening commits are archive-credential diagnostic work: `d15c66e`, `c8cd45f`, `f763f07`, `cb42c01` and `438e3da`. Their aggregate file comparison contains only the new archive diagnostic workflow, its maintainer diagnostic script, the archive sync regression test and `README.md`; it does not include `src/app.js` or `src/styles.css`. The README is changed on both sides, so it needs a deliberate factual reconciliation. Do not blindly merge or overwrite current `main` README content.

**Private CI gate:** only Notes (#47) and Lists (#31) among the ten product-icon PRs are private. Do not push to either private branch until included Actions capacity resets or paid Actions configuration is explicitly confirmed. The owner authorised paid overage in chat, but no paid usage or billing-setting change has been enabled. Do not use self-hosted or personal-device runners.

**CI timing:** the owner's billing screenshot showed the private GitHub Actions included compute and storage allowance exhausted on 29 November 2026, with the included allowance scheduled to reset in two days and US$0 billable usage after discounts. The owner authorised paid overage in chat, but no paid usage or billing-setting change has been enabled. The Notes and Lists PR jobs failed before any steps ran. Defer pushes to those two private branches until included capacity resets or billing configuration is explicitly confirmed. Do not use self-hosted runners or a personal computer.

## Exact asset blob recheck — 29 November 2026

A fresh Git blob comparison was run against the canonical files on Brightdesk-Assets `main` and the corresponding files at the exact open product-PR heads. All ten local product SVGs match their canonical source blobs byte-for-byte:

| Product | Canonical and copied Git blob SHA |
| --- | --- |
| Pages | `8e4cb35ea5918f62d2102775b1f5608eb59d64f8` |
| Sheets | `3765d1a63bcf205fec4af0ea69940ac07c2bb6db` |
| Decks | `49e17f01dd97e0d2e300166c82b60d5ff097edd5` |
| Notes | `3a9332cef159babab6a5bd4642fec0d9e13e7e5f` |
| Database | `3dfc2df71ddde40e16f501f1d36f83ad91d52c57` |
| Forms | `71b9c017ac89c6b2a86b52c9f0c168d38da65fb4` |
| Lists | `10034aab944ffc94b6027b600b06beb5cce465b6` |
| Planner | `c5781db09487556b62a38e935afa05a9789be890` |
| To Do | `8856d1365bdc600780f99e8baa3d359e8e78fd0f` |
| Workspace | `79ef8dceb5f0d9a43cb2cfbc8d7a0d2a4dce96ef` |

The four corporate-mark copies also match their existing source variants exactly:

| Product | Verified local mark Git blob SHA | Source variant |
| --- | --- | --- |
| Lists | `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5` | Shared gradient variant |
| Planner | `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5` | Shared gradient variant |
| To Do | `3e84734f191fab9858541d53060211d4359aa107` | Flat-colour square-corner variant |
| Workspace | `3e84734f191fab9858541d53060211d4359aa107` | Flat-colour square-corner variant |

The current `assets/manifest.json` on Assets `main` remains `{"schemaVersion":1,"assets":[]}`. Hash identity verifies that the product PRs use the existing artwork unchanged; it does not establish third-party rights, grant redistribution permission or approve inclusion in customer installers. Keep both existing mark variants unchanged and keep the approval manifest empty until the separate rights and bundling gates are satisfied.

## Follow-up work identified by this audit

1. Preserve the documented Pages/Sheets standalone-product wordmark as a separate lockup from the full Brightdesk Office Suite wordmark. Do not reuse it for Suite identity or replace either source file without a separate brand decision.
2. Preserve the two approved existing standalone mark variants: the shared/Pages/Sheets/Lists/Planner version and the distinct To Do/Workspace version. Do not alter either SVG without a new explicit brand decision. This visual preservation decision does not approve redistribution or customer-installer bundling.
3. Complete the four standalone renderer mark/favicon fixes included in the Lists (#31), Planner (#29), To Do (#27) and Workspace (#31) product-icon PRs. These are the same combined PRs, not separate follow-ups. Preserve the two confirmed mark variants unchanged; keep the PRs unmerged until current-head CI, desktop visual review and separate asset/installer approval are complete.
4. Complete owner review and remaining verification for the ten-product icon PRs. The latest exact-head check shows successful source/product-quality and README checks for eight products. Lists has two workflow records with no recorded job steps or retrievable logs, so its test result remains unverified even after a retry. The original Notes PR #21 was closed as superseded and replaced by [PR #47](https://github.com/conz20/Brightdesk-Notes/pull/47), based directly on current `main`. The replacement contains the ten canonical SVGs, icon registry, App Centre/navigation wiring, slim 192 px desktop rail, regression tests and hosted-only runner corrections. Its product and README workflows have both failed at runner allocation before executing any step, including after retry, as have the two Lists PR #31 workflows. These are not code/test assertion failures. The owner authorised paid Actions overage, but no additional paid usage or billing configuration has been enabled; the account's included allowance resets in two days. Do not retry until included hosted-runner capacity resets or Actions budget/payment configuration is explicitly confirmed; do not use a self-hosted or personal-device runner. Ten current product-icon PRs are open drafts (nine original PRs plus Notes #47). Desktop visual review, installer verification and separate asset approval remain outstanding. Complete the outstanding CI, integration, desktop visual review and separate asset/installer approval before considering them ready.
5. Keep the two existing in-source renderer layouts documented: Pages/Sheets use `src/assets/brand/` and `src/assets/icons/`, while Decks/Notes/Database/Forms use `src/branding/` and `src/branding/icons/`. The four renderer-fix PRs use `src/assets/brand/` for the newly added brand mark. These paths are all under `src/`; avoid a bulk path migration unless a tested product requirement justifies it.
6. Keep `docs/source-asset-catalog.md` explicit that the library's `912e04...` wordmark is a historical 14 November Pages source snapshot, now linked to its exact source commit. Pages and Sheets current root wordmarks share the separate `8a89d2...` blob from 28 November. The two source identities are documented; preserve them as separate lockups.
7. Keep the shared asset approval manifest empty until exact rights, provenance, redistribution and bundling evidence is complete.

## Audit method and evidence boundary

The audit enumerated recursive Git trees for all 28 repositories on their default `main` branches, then inspected the relevant wordmark, mark, HTML renderer, package `files` rules, native icon preparation references and existing logo PR history. Paths and blob SHAs are repository evidence; renderer references establish source-level use, not successful visual rendering in a packaged installer.

No source artwork, application behaviour, manifest approval, native icon output or installer was changed by this register. Recheck the live paths and hashes before a later artwork migration.
