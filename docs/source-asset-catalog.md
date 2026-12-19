# Source-mirrored Brightdesk artwork

**Purpose:** This catalog records exact copies of artwork already maintained in the ten Brightdesk product repositories. The files are mirrored here so the shared asset library can offer a single, browsable home.

## Important distinctions

- Product icons and social banners are the source-owned images used by or published with the corresponding product repositories.
- Workspace previews are source-owned design previews and product concepts. They are **not** screenshots of running applications and do not prove that depicted features work.
- None of these copied files is automatically approved for redistribution in customer installers. The approved distribution registry `assets/manifest.json` remains the authority and is unchanged.
- No file has been redrawn, restyled, recoloured or otherwise altered during this mirror operation. The source Git blob SHA is recorded for exact comparison.
- Product icon files were refreshed from each source repository's `main` branch on 2026-12-19. The ten workspace previews and ten social banners were checked against the same-day `main` trees and remain byte-for-byte unchanged from their 2026-11-14 source copies. The source path and Git blob SHA make each original content version traceable.

## Brightdesk identity

| Type | Library file | Source | Source Git blob SHA |
| --- | --- | --- | --- |
| Historical Office Suite wordmark snapshot | `assets/branding/brightdesk-logo.svg` | [Brightdesk-Pages/assets/brand/brightdesk-logo.svg at 14 November 2026 source commit](https://github.com/conz20/Brightdesk-Pages/blob/5f2236e55d1ecdf88e9e673bd60946cd8dd7eef2/assets/brand/brightdesk-logo.svg) | `912e04ca6b06c48269138e0831a7aa1b49175312` |
| Standalone Pages/Sheets product wordmark | `assets/branding/brightdesk-product-logo.svg` | [Brightdesk-Pages/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/brand/brightdesk-logo.svg), identical to [Brightdesk-Sheets/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/brand/brightdesk-logo.svg) | `8a89d2c5d8b7997ebde3e38b293adec4521b1374` |
| Shared standalone-product mark (Pages, Sheets, Decks, Notes, Database, Forms, Lists and Planner) | `assets/branding/brightdesk-mark.svg` | [Brightdesk-Pages/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/src/assets/brand/brightdesk-mark.svg); current matching copies checked in the other seven named product repositories | `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5` |
| Brightdesk Office Suite native application mark | `assets/branding/brightdesk-suite-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-suite-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-suite-mark.svg) | `76020bd9dafbd6bfdbb1a1d7463494d1cef22fcd` |
| Brightdesk Office Suite secondary mark | `assets/branding/brightdesk-suite-secondary-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-mark.svg) | `77e44ebf54fdfae670952bec2a389a647bf58ce7` |
| To Do/Workspace standalone-product mark variant | `assets/branding/brightdesk-mark-todo-workspace.svg` | [Brightdesk-To-Do/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/mark.svg), identical to [Brightdesk-Workspace/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/mark.svg) | `3e84734f191fab9858541d53060211d4359aa107` |

**Wordmark and mark source history:** The Office Suite wordmark in `assets/branding/brightdesk-logo.svg` remains an unchanged historical mirror of the Pages source as it existed on 14 November 2026 (source commit `5f2236e55d1ecdf88e9e673bd60946cd8dd7eef2`, source blob `912e04ca6b06c48269138e0831a7aa1b49175312`). The Pages and Sheets standalone wordmark is a distinct, byte-identical current source at blob `8a89d2c5d8b7997ebde3e38b293adec4521b1374`. The Suite primary and secondary native marks remain separate assets. Eight standalone products use the shared mark at blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`; To Do and Workspace use a distinct variant at `3e84734f191fab9858541d53060211d4359aa107`. Preserve all six identity files as separate assets where their source identity differs.

## Product artwork provenance

| Asset type | Library file | Original source | Source Git blob SHA |
| --- | --- | --- | --- |
| Product icon | `assets/product-icons/pages.svg` | [Brightdesk-Pages/assets/icons/pages.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/icons/pages.svg) | `c4e293b083b8776b2f976dcf765f1d245ae78b0c` |
| Workspace preview | `assets/product-previews/pages.svg` | [Brightdesk-Pages/assets/previews/pages-workspace.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/previews/pages-workspace.svg) | `23304786b7ef0efdc1284c7edb456a43f1553d8c` |
| Social banner | `assets/social-previews/pages.svg` | [Brightdesk-Pages/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/social-preview.svg) | `93ff885a7d0aca2b14a79a31dd6387acfe33145a` |
| Product icon | `assets/product-icons/sheets.svg` | [Brightdesk-Sheets/assets/icons/sheets.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/icons/sheets.svg) | `066244e06f2f708debd2033a3f6fed9e46c427d0` |
| Workspace preview | `assets/product-previews/sheets.svg` | [Brightdesk-Sheets/assets/previews/sheets-workspace.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/previews/sheets-workspace.svg) | `fec0e85f4f13abef89196429f903d2d67776fe1b` |
| Social banner | `assets/social-previews/sheets.svg` | [Brightdesk-Sheets/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/social-preview.svg) | `93bee927a35814426e6a23e762d4317ffd3be383` |
| Product icon | `assets/product-icons/decks.svg` | [Brightdesk-Decks/src/branding/icons/decks.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/src/branding/icons/decks.svg) | `4a9843d7fc8611ab0c7b7a4cf384c6b45a40a5fa` |
| Workspace preview | `assets/product-previews/decks.svg` | [Brightdesk-Decks/src/branding/previews/slides.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/src/branding/previews/slides.svg) | `fd2ed65bcf0b8dd32e0602befde12a1e538eb01a` |
| Social banner | `assets/social-previews/decks.svg` | [Brightdesk-Decks/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/assets/social-preview.svg) | `0067a43ff091a2ca864a16d5234a90266d74ba14` |
| Product icon | `assets/product-icons/notes.svg` | [Brightdesk-Notes/src/branding/icons/notes.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/src/branding/icons/notes.svg) | `7cea09fd1d6672707e7944cdc51d36fa4cac42dc` |
| Workspace preview | `assets/product-previews/notes.svg` | [Brightdesk-Notes/src/branding/previews/notes.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/src/branding/previews/notes.svg) | `4f2cd74a5cbc36e35fdc4cd624a5dcbfb193293e` |
| Social banner | `assets/social-previews/notes.svg` | [Brightdesk-Notes/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/assets/social-preview.svg) | `c4199aedb33f834ef2a8b2410e79428f1c9f2238` |
| Product icon | `assets/product-icons/database.svg` | [Brightdesk-Database/src/branding/icons/database.svg](https://github.com/conz20/Brightdesk-Database/blob/main/src/branding/icons/database.svg) | `04064f5acedd9cb23a5b3581a9a93e3300d4af43` |
| Workspace preview | `assets/product-previews/database.svg` | [Brightdesk-Database/src/branding/previews/database.svg](https://github.com/conz20/Brightdesk-Database/blob/main/src/branding/previews/database.svg) | `52105007d9bbd7f9c74307738db67a343397aec9` |
| Social banner | `assets/social-previews/database.svg` | [Brightdesk-Database/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Database/blob/main/assets/social-preview.svg) | `fecd52b777349e80c5b569dfe444be5d2ee517e9` |
| Product icon | `assets/product-icons/forms.svg` | [Brightdesk-Forms/src/branding/icons/forms.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/src/branding/icons/forms.svg) | `1ced45d0cfbcd78d4771ec5b62b1fd645c407f51` |
| Workspace preview | `assets/product-previews/forms.svg` | [Brightdesk-Forms/src/branding/previews/forms.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/src/branding/previews/forms.svg) | `b8bab38883a2920d9fb502567143105c65de112d` |
| Social banner | `assets/social-previews/forms.svg` | [Brightdesk-Forms/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/assets/social-preview.svg) | `6688920eeb87550cdcd391f011cd3194176c0c71` |
| Product icon | `assets/product-icons/lists.svg` | [Brightdesk-Lists/assets/branding/icons/lists.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/branding/icons/lists.svg) | `23235a05cef5731ebf3dcf98e256ce62e58d1804` |
| Workspace preview | `assets/product-previews/lists.svg` | [Brightdesk-Lists/assets/previews/lists.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/previews/lists.svg) | `91d08eb9d06ef1b8e8263ec3de3a53362bc648dc` |
| Social banner | `assets/social-previews/lists.svg` | [Brightdesk-Lists/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/social-preview.svg) | `86e5e5f656b27addfd346c3eff8dbc4efe764621` |
| Product icon | `assets/product-icons/planner.svg` | [Brightdesk-Planner/assets/branding/icons/planner.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/branding/icons/planner.svg) | `4a585ed5dd10cb5b98e8fb1410f0d4d28479c660` |
| Workspace preview | `assets/product-previews/planner.svg` | [Brightdesk-Planner/assets/previews/planner.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/previews/planner.svg) | `0e5ddd4173c06c9c21a794467ace93ee3e0d4d12` |
| Social banner | `assets/social-previews/planner.svg` | [Brightdesk-Planner/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/social-preview.svg) | `d8e676258f86415667ad4cd6e769c51c9b0c4c68` |
| Product icon | `assets/product-icons/todo.svg` | [Brightdesk-To-Do/assets/branding/icons/to-do.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/icons/to-do.svg) | `b6da06eb332b26398a3f89ab77a68aa4d3d99778` |
| Workspace preview | `assets/product-previews/todo.svg` | [Brightdesk-To-Do/assets/previews/to-do.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/previews/to-do.svg) | `f273ed2df2a668ed6678f06d21c7f2415227ec70` |
| Social banner | `assets/social-previews/todo.svg` | [Brightdesk-To-Do/assets/social-preview.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/social-preview.svg) | `cc0912c03753e05f06c8479ca9b38e913542825c` |
| Product icon | `assets/product-icons/workspace.svg` | [Brightdesk-Workspace/assets/branding/icons/workspace.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/icons/workspace.svg) | `981cfb9e01ae43a745b2aa923fe4b2197c8efd65` |
| Workspace preview | `assets/product-previews/workspace.svg` | [Brightdesk-Workspace/assets/previews/workspace.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/previews/workspace.svg) | `2033fc5b28630a34f18dea768e2fb46ffce3b602` |
| Social banner | `assets/social-previews/workspace.svg` | [Brightdesk-Workspace/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/social-preview.svg) | `5ea9af0fd8b69bd9fa723af6725c37ed5703cdf3` |

## Updating the mirrors

When a product repository changes one of these source assets, update the matching file here from the new source version and update its source Git blob SHA in this catalog. Do not alter the mirrored artwork locally in a way that makes it diverge from the product source. If a central-only adaptation is needed, store it separately and label it as an adaptation.
