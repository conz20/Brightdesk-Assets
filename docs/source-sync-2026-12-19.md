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

## Other artwork checked

The current `main` trees for all ten product repositories were checked for the existing workspace preview and social-banner source paths. All ten workspace previews and all ten social banners still match the source Git blob SHAs already recorded in the catalog, so those twenty files were correctly left unchanged.

## Related shared resources and ownership

- **Fonts:** font binaries, source provenance, licensing and font catalogues remain canonical in [Brightdesk-Fonts](https://github.com/conz20/Brightdesk-Fonts).
- **Font preview:** local font discovery and preview generation remain in [Brightdesk-Type-Preview](https://github.com/conz20/Brightdesk-Type-Preview).
- **Reusable typography controls:** shared UI components remain in [Brightdesk-Design-System](https://github.com/conz20/Brightdesk-Design-System).
- **Voice:** shared dictation and speech-engine code remains in [Brightdesk-Voice](https://github.com/conz20/Brightdesk-Voice); executable code and candidate model resources are not copied into this visual asset library.

These repositories have received substantial work since the previous Assets update. Their resources are deliberately linked rather than duplicated because each repository remains its own source of truth.

## Approval and screenshot status

This sync changes only source-mirrored product icons and first-party identity artwork plus their provenance documentation. It does **not** add entries to `assets/manifest.json`, change redistribution or customer-installer bundling approvals, or modify the existing approval scope of the open draft PR #27. A file being mirrored from a first-party product repository is not itself approval to redistribute it in installers.

No product previews or diagrams have been reclassified as verified application screenshots. Genuine screenshots still require capture from tested running builds and exact workflow evidence as described by the repository's screenshot policy.
