# Source-mirrored Brightdesk artwork

**Purpose:** This catalog records first-party visual artwork. Most files are exact copies from the ten Brightdesk product repositories, Brightdesk Wiki and Brightdesk Suite. 32 files were redrawn here on 20 December 2026. The files are mirrored here so the shared asset library can offer a single, browsable home.

## Important distinctions

- **Redrawn files are owned here.** The ten product windows, ten product banners, Suite Home, the Suite map and the ten product guides now start here and are copied out to the other repositories. Do not overwrite them from those repositories. See the [artwork record](app-screens.md#redrawn-artwork).
- Product icons are exact copies from the product repositories.
- Product windows and Suite Home are vector drawings of the real products. They are **not** verified screenshots and do not prove that a feature works.
- The other Help illustrations and the Help site social graphic are sourced from Brightdesk-Wiki. Documentation diagrams are not customer product screenshots.
- None of these copied files is automatically approved for redistribution in customer installers. The approved distribution registry `assets/manifest.json` remains the authority and is unchanged.
- Mirrored files are never redrawn, restyled or recoloured. The source Git blob SHA is recorded for exact comparison.
- The ten product icons and the Office Suite native application mark were redrawn on 20 December 2026, in the finish the owner chose (colour tiles). Each file here is identical to the one in its source repository.
- The source path and Git blob SHA make each original content version traceable.

## Brightdesk identity

| Type | Library file | Source | Source Git blob SHA |
| --- | --- | --- | --- |
| Historical Office Suite wordmark snapshot | `assets/branding/brightdesk-logo.svg` | [Brightdesk-Pages/assets/brand/brightdesk-logo.svg at 14 November 2026 source commit](https://github.com/conz20/Brightdesk-Pages/blob/5f2236e55d1ecdf88e9e673bd60946cd8dd7eef2/assets/brand/brightdesk-logo.svg) | `912e04ca6b06c48269138e0831a7aa1b49175312` |
| Standalone Pages/Sheets product wordmark | `assets/branding/brightdesk-product-logo.svg` | [Brightdesk-Pages/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/brand/brightdesk-logo.svg), identical to [Brightdesk-Sheets/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/brand/brightdesk-logo.svg) | `8a89d2c5d8b7997ebde3e38b293adec4521b1374` |
| Shared standalone-product mark (Pages, Sheets, Decks, Notes, Database, Forms, Lists and Planner) | `assets/branding/brightdesk-mark.svg` | [Brightdesk-Pages/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/src/assets/brand/brightdesk-mark.svg); current matching copies checked in the other seven named product repositories | `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5` |
| Brightdesk Office Suite native application mark | `assets/branding/brightdesk-suite-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-suite-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-suite-mark.svg) | `28ea9b7db5079b8ecdd920f41dcc368603bab6f0` |
| Brightdesk Office Suite secondary mark | `assets/branding/brightdesk-suite-secondary-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-mark.svg) | `77e44ebf54fdfae670952bec2a389a647bf58ce7` |
| To Do/Workspace standalone-product mark variant | `assets/branding/brightdesk-mark-todo-workspace.svg` | [Brightdesk-To-Do/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/mark.svg), identical to [Brightdesk-Workspace/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/mark.svg) | `3e84734f191fab9858541d53060211d4359aa107` |

**Wordmark and mark source history:** The Office Suite wordmark in `assets/branding/brightdesk-logo.svg` remains an unchanged historical mirror of the Pages source as it existed on 14 November 2026 (source commit `5f2236e55d1ecdf88e9e673bd60946cd8dd7eef2`, source blob `912e04ca6b06c48269138e0831a7aa1b49175312`). The Pages and Sheets standalone wordmark is a distinct, byte-identical current source at blob `8a89d2c5d8b7997ebde3e38b293adec4521b1374`. The Suite primary and secondary native marks remain separate assets. Eight standalone products use the shared mark at blob `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5`; To Do and Workspace use a distinct variant at `3e84734f191fab9858541d53060211d4359aa107`. Preserve all six identity files as separate assets where their source identity differs.

## Product artwork provenance

| Asset type | Library file | Original source | Source Git blob SHA |
| --- | --- | --- | --- |
| Product icon | `assets/product-icons/pages.svg` | [Brightdesk-Pages/assets/icons/pages.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/icons/pages.svg) | `d48f29ead16bc5d9529577d6564d1e07ae14bdc1` |
| Product window | `assets/product-previews/pages.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/pages.svg) | `7059e0efe5b8d635d052715d311ccd0fcd6a4419` |
| Social banner | `assets/social-previews/pages.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/pages.svg) | `4cd6e7a9860ba7b866de9e4366fbc978d5980b5b` |
| Product icon | `assets/product-icons/sheets.svg` | [Brightdesk-Sheets/assets/icons/sheets.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/icons/sheets.svg) | `9080e7740553d190c09d02fb7bec1f838859019b` |
| Product window | `assets/product-previews/sheets.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/sheets.svg) | `c76deb22abb06741e7bda64c4a57d617cd9fe2d2` |
| Social banner | `assets/social-previews/sheets.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/sheets.svg) | `f504a974f08c6c778c577735ad42956fe89aafbe` |
| Product icon | `assets/product-icons/decks.svg` | [Brightdesk-Decks/src/branding/icons/decks.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/src/branding/icons/decks.svg) | `0b16c15d5da5d7761d448683edff752b732e1d90` |
| Product window | `assets/product-previews/decks.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/decks.svg) | `9d622a5528c67d42009cd6401da4af90f20e9f5c` |
| Social banner | `assets/social-previews/decks.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/decks.svg) | `1187126d46320ea7d730610f874a0287908d87bc` |
| Product icon | `assets/product-icons/notes.svg` | [Brightdesk-Notes/src/branding/icons/notes.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/src/branding/icons/notes.svg) | `985e731aecb0bd77b86a2a7b31b61d46c825c97d` |
| Product window | `assets/product-previews/notes.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/notes.svg) | `5c79701e154937b185f642ea1c18d11b7730b890` |
| Social banner | `assets/social-previews/notes.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/notes.svg) | `146c295e9911d1f6ce51da013d425a0c6c301f16` |
| Product icon | `assets/product-icons/database.svg` | [Brightdesk-Database/src/branding/icons/database.svg](https://github.com/conz20/Brightdesk-Database/blob/main/src/branding/icons/database.svg) | `76c1f4a982af16db0a73546039c93a5b40e85efb` |
| Product window | `assets/product-previews/database.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/database.svg) | `1ebaf1a54b738499ea8dc39b43cad30fa537c02b` |
| Social banner | `assets/social-previews/database.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/database.svg) | `272b1c46857251bc300aceea774ce3de7eac7848` |
| Product icon | `assets/product-icons/forms.svg` | [Brightdesk-Forms/src/branding/icons/forms.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/src/branding/icons/forms.svg) | `f4ed6f04bd842fa0e828ea3675ce9e19372f0a61` |
| Product window | `assets/product-previews/forms.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/forms.svg) | `e3dcd6d0eac03ddb1bc30f5a2d09c801c35d4ffa` |
| Social banner | `assets/social-previews/forms.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/forms.svg) | `119afe8cb648f2db4339d9837a5f053facc62a76` |
| Product icon | `assets/product-icons/lists.svg` | [Brightdesk-Lists/assets/branding/icons/lists.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/branding/icons/lists.svg) | `65516533d68c82b0bbad3316f2e05e484370623d` |
| Product window | `assets/product-previews/lists.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/lists.svg) | `249de1281bec771474e01093ecdafab7fdf95326` |
| Social banner | `assets/social-previews/lists.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/lists.svg) | `32728e09a1cb842a8055aea5eb4c7110065f4b7a` |
| Product icon | `assets/product-icons/planner.svg` | [Brightdesk-Planner/assets/branding/icons/planner.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/branding/icons/planner.svg) | `51d6a84f3b52064be34bc1bc265d3688e1e0201b` |
| Product window | `assets/product-previews/planner.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/planner.svg) | `5fa19f7943f05c0b675dd0f0b9c262f3b2995905` |
| Social banner | `assets/social-previews/planner.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/planner.svg) | `e1cde9e74f7ae769fbf743cc0ed5e9785a50f2a7` |
| Product icon | `assets/product-icons/todo.svg` | [Brightdesk-To-Do/assets/branding/icons/to-do.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/icons/to-do.svg) | `843dc63b34cf568ad80f7eddb6b4d397a96b7d4c` |
| Product window | `assets/product-previews/todo.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/todo.svg) | `d581c01613aa5103634cd2b49096359dc9204843` |
| Social banner | `assets/social-previews/todo.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/todo.svg) | `1df3bd0c76ca626c1ed68cbd7726025517fab2f6` |
| Product icon | `assets/product-icons/workspace.svg` | [Brightdesk-Workspace/assets/branding/icons/workspace.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/icons/workspace.svg) | `19cb815db61803244e05a956f1c05e9ccd4d9484` |
| Product window | `assets/product-previews/workspace.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/workspace.svg) | `f28a19b73ee22fbc68ce4b974dd2110d3c48f6b5` |
| Social banner | `assets/social-previews/workspace.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/workspace.svg) | `d041b897b288a896983306cc763d00ec894ba3f5` |

## Brightdesk Wiki and Suite artwork

The Help workflow, the privacy diagram and the Help social graphic are mirrored from Brightdesk-Wiki at commit `03b60c4450cb6039bbb9534bb08afc5b41c5b22e`. The rows marked "Redrawn" are owned here.

| Asset type | Library file | Canonical source | Source Git blob SHA |
| --- | --- | --- | --- |
| Suite Home window | `assets/suite-previews/brightdesk-home.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/suite-previews/brightdesk-home.svg) | `3cd41dce0ba499ce77edf68e047ee3da80750d18` |
| Help site social graphic | `assets/social-previews/help-site.svg` | [Brightdesk-Wiki/docs/assets/images/brightdesk-help-social.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/docs/assets/images/brightdesk-help-social.svg) | `9780eae62fe3e13cda09c0b47b774b0b1fda06aa` |
| Help suite map | `docs/media/brightdesk-suite-map.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/brightdesk-suite-map.svg) | `dcd1b947d27b65f526c7265cc538da83cc4b9763` |
| Help workflow | `docs/media/help-workflow.svg` | [Brightdesk-Wiki/assets/illustrations/help-workflow.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/help-workflow.svg) | `9e71465e90aa9395c3c864f799edf874567d85c9` |
| Offline-first privacy diagram | `docs/media/offline-first-privacy.svg` | [Brightdesk-Wiki/assets/illustrations/offline-first-privacy.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/offline-first-privacy.svg) | `f203fe28dd336985a818b43de598859341fd30ad` |
| Product guide — Pages | `docs/media/guide-pages.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-pages.svg) | `0cf1bf7d30ebe0bb60db9fcccbbeeff9ce09c776` |
| Product guide — Sheets | `docs/media/guide-sheets.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-sheets.svg) | `ec9b77edafdddf09845ebef1dfff87cb8f182560` |
| Product guide — Decks | `docs/media/guide-decks.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-decks.svg) | `c59439338aae1db049cdc6317aab4b2558091dad` |
| Product guide — Notes | `docs/media/guide-notes.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-notes.svg) | `f0f49f0f7a8671c7dff57c7c9bee68aca6eab45f` |
| Product guide — Database | `docs/media/guide-database.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-database.svg) | `82f77bf5bcd0af2c182af11ddc796e62275f3a91` |
| Product guide — Forms | `docs/media/guide-forms.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-forms.svg) | `4fd725ebb7b39d5e3ea5026e7544cefa927cfceb` |
| Product guide — Lists | `docs/media/guide-lists.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-lists.svg) | `65415f5fd78a87b30cb208d8d107b70657e14f32` |
| Product guide — Planner | `docs/media/guide-planner.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-planner.svg) | `668c861fe5fdea6ca5c546d3fec72e40440f409b` |
| Product guide — To Do | `docs/media/guide-to-do.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-to-do.svg) | `22847881eb9850d6604345221e48f178bfedbdba` |
| Product guide — Workspace | `docs/media/guide-workspace.svg` | Redrawn in this repository on 20 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-workspace.svg) | `6a8280d7461cb32b9c198296c463b052122cfe15` |

The Suite Home asset is a vector drawing of the real window, **not a verified screenshot**. The Help graphics are documentation/social artwork. None of these files has been added to the distributable manifest or approved for customer installer bundling.


## Portfolio-wide source coverage — 20 December 2026

The shared artwork inventory was checked against the current `main` trees of the exact 29-repository Brightdesk portfolio (including this repository). Source mirrors are kept byte-for-byte; duplicate copies embedded in product source trees or vendored dependencies are not copied again. The approved installer registry remains separate.

| Brightdesk repository | Source artwork represented in this library | Handling |
| --- | --- | --- |
| Brightdesk-suite | Suite identity, ten product icons, Suite Home window | Mirrored in the identity, product-icon and suite-preview collections |
| Brightdesk-Pages | Pages identity, icon, product window, banner | Mirrored in the matching collections |
| Brightdesk-Sheets | Sheets identity, icon, product window, banner | Mirrored in the matching collections |
| Brightdesk-Decks | Decks icon, product window, banner | Mirrored in the matching collections |
| Brightdesk-Notes | Notes icon, product window, banner | Mirrored in the matching collections |
| Brightdesk-Database | Database icon, product window, banner | Mirrored in the matching collections |
| Brightdesk-Forms | Forms icon, product window, banner | Mirrored in the matching collections |
| Brightdesk-AI | Portfolio architecture diagram | Source identified; not copied into customer artwork collections because it is internal architecture documentation |
| Brightdesk-Lists | Lists icon, product window, banner, brand mark | Mirrored; only the exact Lists mark has installer approval |
| Brightdesk-Planner | Planner icon, product window, banner | Mirrored in the matching collections |
| Brightdesk-To-Do | To Do icon, product window, banner, mark variant | Mirrored in the matching collections |
| Brightdesk-Workspace | Workspace icon, product window, banner, mark variant | Mirrored in the matching collections |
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
