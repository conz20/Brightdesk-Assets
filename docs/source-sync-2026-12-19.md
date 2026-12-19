# Brightdesk Assets source sync — 19 December 2026

**Scope:** the 29-repository Brightdesk portfolio, excluding the separate Hide Gemini extension. This update refreshes the ten product-icon mirrors and adds the separate Pages/Sheets standalone-product wordmark from the corresponding product repositories' current `main` branches. The shared Office Suite wordmark is preserved unchanged.

## Product icon mirrors

Each file was fetched from the source repository and copied unchanged. The resulting Brightdesk-Assets Git blob SHA matches the source Git blob SHA exactly.

| Product | Assets library file | Canonical source file | Source and mirrored Git blob SHA |
| --- | --- | --- | --- |
| Pages | `assets/product-icons/pages.svg` | [Brightdesk-Pages/assets/icons/pages.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/icons/pages.svg) | `c4e293b083b8776b2f976dcf765f1d245ae78b0c` |
| Sheets | `assets/product-icons/sheets.svg` | [Brightdesk-Sheets/assets/icons/sheets.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/icons/sheets.svg) | `066244e06f2f708debd2033a3f6fed9e46c427d0` |
| Decks | `assets/product-icons/decks.svg` | [Brightdesk-Decks/src/branding/icons/decks.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/src/branding/icons/decks.svg) | `4a9843d7fc8611ab0c7b7a4cf384c6b45a40a5fa` |
| Notes | `assets/product-icons/notes.svg` | [Brightdesk-Notes/src/branding/icons/notes.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/src/branding/icons/notes.svg) | `7cea09fd1d6672707e7944cdc51d36fa4cac42dc` |
| Database | `assets/product-icons/database.svg` | [Brightdesk-Database/src/branding/icons/database.svg](https://github.com/conz20/Brightdesk-Database/blob/main/src/branding/icons/database.svg) | `04064f5acedd9cb23a5b3581a9a93e3300d4af43` |
| Forms | `assets/product-icons/forms.svg` | [Brightdesk-Forms/src/branding/icons/forms.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/src/branding/icons/forms.svg) | `1ced45d0cfbcd78d4771ec5b62b1fd645c407f51` |
| Lists | `assets/product-icons/lists.svg` | [Brightdesk-Lists/assets/branding/icons/lists.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/branding/icons/lists.svg) | `23235a05cef5731ebf3dcf98e256ce62e58d1804` |
| Planner | `assets/product-icons/planner.svg` | [Brightdesk-Planner/assets/branding/icons/planner.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/branding/icons/planner.svg) | `4a585ed5dd10cb5b98e8fb1410f0d4d28479c660` |
| To Do | `assets/product-icons/todo.svg` | [Brightdesk-To-Do/assets/branding/icons/to-do.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/icons/to-do.svg) | `b6da06eb332b26398a3f89ab77a68aa4d3d99778` |
| Workspace | `assets/product-icons/workspace.svg` | [Brightdesk-Workspace/assets/branding/icons/workspace.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/icons/workspace.svg) | `981cfb9e01ae43a745b2aa923fe4b2197c8efd65` |

## Standalone Pages and Sheets product wordmark

The current standalone-product wordmark is now mirrored separately at `assets/branding/brightdesk-product-logo.svg`. Its current source is [Brightdesk-Pages/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/brand/brightdesk-logo.svg); the matching [Brightdesk-Sheets source](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/brand/brightdesk-logo.svg) has the same exact Git blob SHA.

| Assets library file | Canonical source files | Source and mirrored Git blob SHA |
| --- | --- | --- |
| `assets/branding/brightdesk-product-logo.svg` | Pages and Sheets `assets/brand/brightdesk-logo.svg` | `8a89d2c5d8b7997ebde3e38b293adec4521b1374` |

The existing `assets/branding/brightdesk-logo.svg` remains the historical Brightdesk Office Suite wordmark and was not replaced. This keeps the shared Suite identity separate from the standalone Pages/Sheets product lockup.

## Additional Brightdesk brand marks

Three additional first-party marks were missing from the shared mirror. Each was copied unchanged from its current source file and the resulting Assets blob SHA matches the source blob SHA exactly.

| Asset | Assets library file | Canonical source file | Source and mirrored Git blob SHA |
| --- | --- | --- | --- |
| Office Suite native application mark | `assets/branding/brightdesk-suite-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-suite-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-suite-mark.svg) | `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd` |
| Office Suite secondary mark | `assets/branding/brightdesk-suite-secondary-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-mark.svg) | `77e44ebf54fdfae670952bec2a389a647bf58ce7` |
| To Do/Workspace standalone mark variant | `assets/branding/brightdesk-mark-todo-workspace.svg` | [Brightdesk-To-Do/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/mark.svg), identical to [Brightdesk-Workspace/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/mark.svg) | `3e84734f191fab9858541d53060211d4359aa107` |

The existing shared mark at `assets/branding/brightdesk-mark.svg` remains the separate Pages/Sheets/Decks/Notes/Database/Forms/Lists/Planner variant. The Office Suite wordmark and standalone Pages/Sheets product wordmark also remain separate. These additions do not replace or delete any prior identity asset.

## Help illustrations and Suite Home concept

The ten older Help workflow illustrations were replaced byte-for-byte with the current source versions from Brightdesk-Wiki `main`, commit `03b60c4450cb6039bbb9534bb08afc5b41c5b22e`. Their canonical source paths are now `assets/illustrations/workflows/guide-<product>.svg`, rather than the former historical `docs/assets/images/` location. Three additional current Wiki diagrams were added at `docs/media/brightdesk-suite-map.svg`, `docs/media/help-workflow.svg` and `docs/media/offline-first-privacy.svg`. The Help site social graphic was added at `assets/social-previews/help-site.svg`.

The current Suite Home concept used by the Brightdesk-suite README was mirrored to `assets/suite-previews/brightdesk-home.svg` from Brightdesk-suite `main`, commit `0f4b0abc852f9b25ae774244821d6da84012f0da`. It is labelled as design concept artwork, not a verified screenshot. An old, unused Suite dashboard concept and the legacy 2024 hero composite were not copied; the latter contains misleading, non-verified screen imagery. No source files were deleted from their owning repositories.

| Assets library file | Canonical source | Source Git blob SHA |
| --- | --- | --- |
| `docs/media/guide-pages.svg` | [Wiki guide-pages.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-pages.svg) | `393eeaaac230cbba236703b48230d01ff56a703c` |
| `docs/media/guide-sheets.svg` | [Wiki guide-sheets.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-sheets.svg) | `434709492beb61a4dc4d485979d644e50f678531` |
| `docs/media/guide-decks.svg` | [Wiki guide-decks.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-decks.svg) | `7b682046f50e30ac4da5915fc8153dd2650362b7` |
| `docs/media/guide-notes.svg` | [Wiki guide-notes.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-notes.svg) | `3cad50a0de574ba1d92da364e21df0db31d1160a` |
| `docs/media/guide-database.svg` | [Wiki guide-database.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-database.svg) | `7182688f06f09f5c4d86fd845249cce604297cf1` |
| `docs/media/guide-forms.svg` | [Wiki guide-forms.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-forms.svg) | `f4ace4a4acbb7da5bb25e26cd9aea960656b7255` |
| `docs/media/guide-lists.svg` | [Wiki guide-lists.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-lists.svg) | `7770015fe6158f87ad8651bfacc3b2844d3b815d` |
| `docs/media/guide-planner.svg` | [Wiki guide-planner.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-planner.svg) | `17c8a8309acb3669d64313126bcfd9e237ecccbe` |
| `docs/media/guide-to-do.svg` | [Wiki guide-to-do.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-to-do.svg) | `7f92168ec96c7075cf14bd9f5f5d4290e7a254f3` |
| `docs/media/guide-workspace.svg` | [Wiki guide-workspace.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-workspace.svg) | `fe31371e5b4b553c08ee9e51d50e3bc607acded3` |
| `docs/media/brightdesk-suite-map.svg` | [Wiki brightdesk-suite-map.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/brightdesk-suite-map.svg) | `e26de2f2e4c13a61cc73f502406801c6b534efc1` |
| `docs/media/help-workflow.svg` | [Wiki help-workflow.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/help-workflow.svg) | `9e71465e90aa9395c3c864f799edf874567d85c9` |
| `docs/media/offline-first-privacy.svg` | [Wiki offline-first-privacy.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/offline-first-privacy.svg) | `f203fe28dd336985a818b43de598859341fd30ad` |
| `assets/social-previews/help-site.svg` | [Wiki brightdesk-help-social.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/docs/assets/images/brightdesk-help-social.svg) | `9780eae62fe3e13cda09c0b47b774b0b1fda06aa` |
| `assets/suite-previews/brightdesk-home.svg` | [Suite brightdesk-home.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-home.svg) | `e6fa9f057d9b9036fa6615760bdd2ca565f8a48c` |

## Other artwork checked

The current `main` trees for all ten product repositories were checked for the existing workspace preview and social-banner source paths. All ten workspace previews and all ten social banners still match the source Git blob SHAs already recorded in the catalog, so those twenty files were correctly left unchanged.

## Related shared resources and ownership

- **Fonts:** font binaries, source provenance, licensing and font catalogues remain canonical in [Brightdesk-Fonts](https://github.com/conz20/Brightdesk-Fonts).
- **Font preview:** local font discovery and preview generation remain in [Brightdesk-Type-Preview](https://github.com/conz20/Brightdesk-Type-Preview).
- **Reusable typography controls:** shared UI components remain in [Brightdesk-Design-System](https://github.com/conz20/Brightdesk-Design-System).
- **Voice:** shared dictation and speech-engine code remains in [Brightdesk-Voice](https://github.com/conz20/Brightdesk-Voice); executable code and candidate model resources are not copied into this visual asset library.

These repositories have received substantial work since the previous Assets update. Their resources are deliberately linked rather than duplicated because each repository remains its own source of truth.

## Approval and screenshot status

This sync changes source-mirrored product icons, first-party identity artwork, Help illustrations/social artwork and the Suite Home design concept, together with their provenance and documentation. It does **not** add entries to `assets/manifest.json`, change redistribution or customer-installer bundling approvals, or modify the existing approval scope of the open draft PR #27. A file being mirrored from a first-party product repository is not itself approval to redistribute it in installers.

No product previews or diagrams have been reclassified as verified application screenshots. Genuine screenshots still require capture from tested running builds and exact workflow evidence as described by the repository's screenshot policy.
