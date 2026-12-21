# Brightdesk logo and brand asset location register

**Current check:** 19 December 2026  
**Scope:** Brightdesk Suite plus the ten approved standalone products.  
**Purpose:** Record the separate Office Suite and standalone-product wordmarks, native Suite marks, standalone mark variants and ten product icons mirrored in Brightdesk-Assets.

This is a source-location and provenance register. It is not a trademark opinion, redistribution approval, installer-bundling approval, visual sign-off or proof that an asset renders correctly in a packaged application.

## Identity assets

| Identity | Assets library file | Canonical source | Source Git blob SHA |
| --- | --- | --- | --- |
| Brightdesk Office Suite wordmark | `assets/branding/brightdesk-logo.svg` | [Brightdesk-suite/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/brand/brightdesk-logo.svg) | `2a79fb24c24d07d08cce24ee577cd086cb366bfc` |
| Standalone Pages/Sheets product wordmark | `assets/branding/brightdesk-product-logo.svg` | Current [Pages](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/brand/brightdesk-logo.svg) and [Sheets](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/brand/brightdesk-logo.svg) source files; byte-identical | `bb22a303ca57a1da68f421e4281373c234fe4fbf` |
| Shared standalone-product mark (Pages, Sheets, Decks, Notes, Database, Forms, Lists, Planner) | `assets/branding/brightdesk-mark.svg` | [Brightdesk-Pages/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/src/assets/brand/brightdesk-mark.svg); current matching source copies checked in the other seven named product repositories | `24c72ae085eed38fe4fdd8ffd36f7ac8b79286d5` |
| Office Suite native application mark | `assets/branding/brightdesk-suite-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-suite-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-suite-mark.svg) | `28ea9b7db5079b8ecdd920f41dcc368603bab6f0` |
| Office Suite secondary mark | `assets/branding/brightdesk-suite-secondary-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-mark.svg) | `24c72ae085eed38fe4fdd8ffd36f7ac8b79286d5` |
| To Do/Workspace standalone-product mark variant | `assets/branding/brightdesk-mark-todo-workspace.svg` | [Brightdesk-To-Do/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/mark.svg) and [Brightdesk-Workspace/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/mark.svg); byte-identical | `bf9a5f305c1b35cda2927082faf6feb9d3b8d06d` |

All Brightdesk logos were redrawn on 21 December 2026 to match the new Office Suite icon, with the owner's approval. The Office Suite wordmark and the standalone Pages/Sheets product wordmark are different lockups and remain separate. The shared mark and the To Do/Workspace mark (the same drawing without shading) are different source variants and must not be substituted for each other. The Office Suite secondary mark is the same file as the shared mark. The Suite primary and secondary marks are also distinct.

## Ten product icons

The canonical product icon artwork is mirrored under `assets/product-icons/`. Each file was replaced with the new icon the owner chose on 20 December 2026, and is identical to the file in the product repository. Its exact source Git blob SHA is recorded in [the source asset catalogue](source-asset-catalog.md). The Suite mark is not a product icon, and no product icon replaces the corporate Brightdesk mark.

| Product | Canonical source path | Assets library file |
| --- | --- | --- |
| Pages | `Brightdesk-Pages/assets/icons/pages.svg` | `assets/product-icons/pages.svg` |
| Sheets | `Brightdesk-Sheets/assets/icons/sheets.svg` | `assets/product-icons/sheets.svg` |
| Decks | `Brightdesk-Decks/src/branding/icons/decks.svg` | `assets/product-icons/decks.svg` |
| Notes | `Brightdesk-Notes/src/branding/icons/notes.svg` | `assets/product-icons/notes.svg` |
| Database | `Brightdesk-Database/src/branding/icons/database.svg` | `assets/product-icons/database.svg` |
| Forms | `Brightdesk-Forms/src/branding/icons/forms.svg` | `assets/product-icons/forms.svg` |
| Lists | `Brightdesk-Lists/assets/branding/icons/lists.svg` | `assets/product-icons/lists.svg` |
| Planner | `Brightdesk-Planner/assets/branding/icons/planner.svg` | `assets/product-icons/planner.svg` |
| To Do | `Brightdesk-To-Do/assets/branding/icons/to-do.svg` | `assets/product-icons/todo.svg` |
| Workspace | `Brightdesk-Workspace/assets/branding/icons/workspace.svg` | `assets/product-icons/workspace.svg` |

## Ownership and packaging boundaries

- **Brightdesk-Assets** is the shared offline-first artwork mirror and provenance/approval registry. It is not a CDN, runtime service or required network dependency.
- **Brightdesk-Fonts** remains the source of truth for font binaries, font provenance, font licensing and font catalogue integrity.
- **Brightdesk-Type-Preview** remains the source of truth for local font-preview contracts and generation.
- **Brightdesk-Design-System** owns reusable UI components and design contracts.
- Product workspace previews and social banners are not verified product screenshots. No verified screenshot was added by this source sync.
- The eight entries in `assets/manifest.json` remain the only approved distributable entries. Product icons and the additional identity artwork mirrored by PR #91 are not automatically approved for installer bundling. A source match or Git blob SHA is not rights or packaging approval.

## Historical audit

The earlier 29 November 2026, 28-repository audit is retained at [docs/archive/logo-location-register-2026-11-29.md](archive/logo-location-register-2026-11-29.md). Its historical observations are not current where they differ from this register.
