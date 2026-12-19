# Source-mirrored Brightdesk artwork

**Purpose:** This catalog records exact copies of first-party visual artwork maintained in the ten Brightdesk product repositories, Brightdesk Wiki and Brightdesk Suite. The files are mirrored here so the shared asset library can offer a single, browsable home.

## Important distinctions

- Product icons and social banners are the source-owned images used by or published with the corresponding product repositories.
- Workspace previews and the Suite Home concept are source-owned design previews. They are **not** screenshots of running applications and do not prove that depicted features work.
- Help workflow illustrations and the Help site social graphic are sourced from Brightdesk-Wiki. Documentation diagrams are not customer product screenshots.
- None of these copied files is automatically approved for redistribution in customer installers. The approved distribution registry `assets/manifest.json` remains the authority and is unchanged.
- No file has been redrawn, restyled, recoloured or otherwise altered during this mirror operation. The source Git blob SHA is recorded for exact comparison.
- Product icon files were refreshed from each source repository's `main` branch on 2026-12-19. The ten workspace previews and ten product social banners were checked against the same-day `main` trees and remain byte-for-byte unchanged from their 2026-11-14 source copies.
- Ten older Help workflow diagrams were replaced byte-for-byte with current Wiki `main` versions. Three additional current Help diagrams, one Help social graphic and the current Suite Home concept were added as separate source-mirrored assets.
- The source path and Git blob SHA make each original content version traceable.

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

## Brightdesk Wiki and Suite artwork

The ten current product-guide illustrations are mirrored from Brightdesk-Wiki's current `main` branch at commit `03b60c4450cb6039bbb9534bb08afc5b41c5b22e`. The three additional Help diagrams and Help social graphic are from the same source repository and branch. The Suite Home concept is from Brightdesk-suite's current `main` branch at commit `0f4b0abc852f9b25ae774244821d6da84012f0da`.

| Asset type | Library file | Canonical source | Source Git blob SHA |
| --- | --- | --- | --- |
| Suite Home concept | `assets/suite-previews/brightdesk-home.svg` | [Brightdesk-suite/assets/product-experience/brightdesk-home.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-home.svg) | `e6fa9f057d9b9036fa6615760bdd2ca565f8a48c` |
| Help site social graphic | `assets/social-previews/help-site.svg` | [Brightdesk-Wiki/docs/assets/images/brightdesk-help-social.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/docs/assets/images/brightdesk-help-social.svg) | `9780eae62fe3e13cda09c0b47b774b0b1fda06aa` |
| Help suite map | `docs/media/brightdesk-suite-map.svg` | [Brightdesk-Wiki/assets/illustrations/brightdesk-suite-map.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/brightdesk-suite-map.svg) | `e26de2f2e4c13a61cc73f502406801c6b534efc1` |
| Help workflow | `docs/media/help-workflow.svg` | [Brightdesk-Wiki/assets/illustrations/help-workflow.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/help-workflow.svg) | `9e71465e90aa9395c3c864f799edf874567d85c9` |
| Offline-first privacy diagram | `docs/media/offline-first-privacy.svg` | [Brightdesk-Wiki/assets/illustrations/offline-first-privacy.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/offline-first-privacy.svg) | `f203fe28dd336985a818b43de598859341fd30ad` |
| Product guide — Pages | `docs/media/guide-pages.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-pages.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-pages.svg) | `393eeaaac230cbba236703b48230d01ff56a703c` |
| Product guide — Sheets | `docs/media/guide-sheets.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-sheets.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-sheets.svg) | `434709492beb61a4dc4d485979d644e50f678531` |
| Product guide — Decks | `docs/media/guide-decks.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-decks.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-decks.svg) | `7b682046f50e30ac4da5915fc8153dd2650362b7` |
| Product guide — Notes | `docs/media/guide-notes.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-notes.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-notes.svg) | `3cad50a0de574ba1d92da364e21df0db31d1160a` |
| Product guide — Database | `docs/media/guide-database.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-database.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-database.svg) | `7182688f06f09f5c4d86fd845249cce604297cf1` |
| Product guide — Forms | `docs/media/guide-forms.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-forms.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-forms.svg) | `f4ace4a4acbb7da5bb25e26cd9aea960656b7255` |
| Product guide — Lists | `docs/media/guide-lists.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-lists.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-lists.svg) | `7770015fe6158f87ad8651bfacc3b2844d3b815d` |
| Product guide — Planner | `docs/media/guide-planner.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-planner.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-planner.svg) | `17c8a8309acb3669d64313126bcfd9e237ecccbe` |
| Product guide — To Do | `docs/media/guide-to-do.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-to-do.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-to-do.svg) | `7f92168ec96c7075cf14bd9f5f5d4290e7a254f3` |
| Product guide — Workspace | `docs/media/guide-workspace.svg` | [Brightdesk-Wiki/assets/illustrations/workflows/guide-workspace.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/workflows/guide-workspace.svg) | `fe31371e5b4b553c08ee9e51d50e3bc607acded3` |

The Suite Home asset is **design concept artwork, not a verified application screenshot**. The Help graphics are documentation/social artwork. None of these files has been added to the distributable manifest or approved for customer installer bundling.


## Portfolio-wide source coverage — 20 December 2026

The shared artwork inventory was checked against the current `main` trees of the exact 29-repository Brightdesk portfolio (including this repository). Source mirrors are kept byte-for-byte; duplicate copies embedded in product source trees or vendored dependencies are not copied again. The approved installer registry remains separate.

| Brightdesk repository | Source artwork represented in this library | Handling |
| --- | --- | --- |
| Brightdesk-suite | Suite identity, ten product icons, Suite Home concept | Mirrored in the identity, product-icon and suite-preview collections |
| Brightdesk-Pages | Pages identity, icon, workspace preview, social banner | Mirrored in the matching collections |
| Brightdesk-Sheets | Sheets identity, icon, workspace preview, social banner | Mirrored in the matching collections |
| Brightdesk-Decks | Decks icon, workspace preview, social banner | Mirrored in the matching collections |
| Brightdesk-Notes | Notes icon, workspace preview, social banner | Mirrored in the matching collections |
| Brightdesk-Database | Database icon, workspace preview, social banner | Mirrored in the matching collections |
| Brightdesk-Forms | Forms icon, workspace preview, social banner | Mirrored in the matching collections |
| Brightdesk-AI | Portfolio architecture diagram | Source identified; not copied into customer artwork collections because it is internal architecture documentation |
| Brightdesk-Lists | Lists icon, workspace preview, social banner, brand mark | Mirrored; only the exact Lists mark has installer approval |
| Brightdesk-Planner | Planner icon, workspace preview, social banner | Mirrored in the matching collections |
| Brightdesk-To-Do | To Do icon, workspace preview, social banner, mark variant | Mirrored in the matching collections |
| Brightdesk-Workspace | Workspace icon, workspace preview, social banner, mark variant | Mirrored in the matching collections |
| Brightdesk-Fonts | Font families and font licence/source material | Ownership remains in Brightdesk-Fonts; not duplicated here |
| Brightdesk-Localization | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Engine | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Design-System | Eight shared placeholders and navigation-states diagram | Placeholders already mirrored; navigation diagram newly mirrored below |
| Brightdesk-Common-Libs | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Common-Actions | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Developer-Tools | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Extensions | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Wiki | Ten Help product icons, ten workflow illustrations, suite/help/privacy diagrams, Help social graphic and favicon | Existing Help artwork retained; distinct Wiki icons and favicon newly mirrored |
| Brightdesk-Release-Tools | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Services | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Type-Preview | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Printing | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Voice | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Archives | Archive emblem and recovery/protection model diagram | Newly mirrored as source artwork; diagram remains documentation/design material, not a verified implementation claim |
| Brightdesk-Resource-Delivery | No standalone visual asset files found in the current repository tree | No mirror required |
| Brightdesk-Assets | Shared identity, product artwork, placeholders, previews, Help media and source-mirror catalogue | This repository is the central library and source of its own original artwork |

### Newly mirrored files

| Library file | Source repository/path | Source Git blob SHA |
| --- | --- | --- |
| `assets/source-mirrors/archives/brightdesk-archive-mark.svg` | [Brightdesk-Archives/assets/brightdesk-archive-mark.svg](https://github.com/conz20/Brightdesk-Archives/blob/main/assets/brightdesk-archive-mark.svg) | `bf3d4f8ab0a1be8294b9f403e6336f6321deddf4` |
| `assets/source-mirrors/archives/brightdesk-protection-model.svg` | [Brightdesk-Archives/assets/brightdesk-protection-model.svg](https://github.com/conz20/Brightdesk-Archives/blob/main/assets/brightdesk-protection-model.svg) | `dd9b00443337f2e7cb4f341b1333f587ba319a3f` |
| `assets/source-mirrors/design-system/navigation-states.svg` | [Brightdesk-Design-System/assets/navigation-states.svg](https://github.com/conz20/Brightdesk-Design-System/blob/main/assets/navigation-states.svg) | `cf8c4cdf239f8096fd9bf892fd1620ef13bf85a8` |
| `assets/source-mirrors/wiki/icons/database.svg` | [Brightdesk-Wiki/assets/icons/database.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/database.svg) | `f9f9bfde60e14e34c82d7aafd5d72a1343839847` |
| `assets/source-mirrors/wiki/icons/decks.svg` | [Brightdesk-Wiki/assets/icons/decks.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/decks.svg) | `c5595d08fa9280893fb8db289be5a762ee861fcb` |
| `assets/source-mirrors/wiki/icons/forms.svg` | [Brightdesk-Wiki/assets/icons/forms.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/forms.svg) | `7dab401a21056aa6087d9359007d76180a3528dd` |
| `assets/source-mirrors/wiki/icons/lists.svg` | [Brightdesk-Wiki/assets/icons/lists.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/lists.svg) | `7673e384fb0c7d03719206a7a64f8c1433de9bb8` |
| `assets/source-mirrors/wiki/icons/notes.svg` | [Brightdesk-Wiki/assets/icons/notes.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/notes.svg) | `6bd098e2c4f656cf8be80d59c270d4371bb8ccc4` |
| `assets/source-mirrors/wiki/icons/pages.svg` | [Brightdesk-Wiki/assets/icons/pages.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/pages.svg) | `68babb12d98a85373b82bba5fef413b3bfe233c4` |
| `assets/source-mirrors/wiki/icons/planner.svg` | [Brightdesk-Wiki/assets/icons/planner.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/planner.svg) | `1794a5a2cd88e173b35f3d40af2806ef3fdfa253` |
| `assets/source-mirrors/wiki/icons/sheets.svg` | [Brightdesk-Wiki/assets/icons/sheets.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/sheets.svg) | `664bbd20124d783b5cfa16f8fc6b2fc893e6e819` |
| `assets/source-mirrors/wiki/icons/to-do.svg` | [Brightdesk-Wiki/assets/icons/to-do.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/to-do.svg) | `29515519d0a0cfe637cfb86ca771aa3d018c0660` |
| `assets/source-mirrors/wiki/icons/workspace.svg` | [Brightdesk-Wiki/assets/icons/workspace.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/icons/workspace.svg) | `3190cb203c3ff170bf3e13b71c83bf4a448477c2` |
| `assets/source-mirrors/wiki/brightdesk-help-favicon.svg` | [Brightdesk-Wiki/docs/favicon.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/docs/favicon.svg) | `4cc02df2b7e73ee3ced723321545c21cf2d45e7b` |

The newly mirrored Wiki icons are deliberately kept separate from the ten product application icons: the Help site has its own icon artwork and the files are not byte-identical. The Archives diagram contains an explicit implementation-in-progress label and is retained as source artwork only. No newly mirrored file is added to `assets/manifest.json`; none gains customer installer approval by being mirrored.

The Fonts repository remains the authoritative home for font binaries and licences. The shared catalogue records that ownership rather than creating another uncontrolled font distribution point. Vendored font copies and repeated product-level copies are not duplicated in this repository.


## Updating the mirrors

When a product repository changes one of these source assets, update the matching file here from the new source version and update its source Git blob SHA in this catalog. Do not alter the mirrored artwork locally in a way that makes it diverge from the product source. If a central-only adaptation is needed, store it separately and label it as an adaptation.
