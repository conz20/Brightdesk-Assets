# Source-mirrored Brightdesk artwork

**Purpose:** This catalog records first-party visual artwork. Most files are exact copies from the ten Brightdesk product repositories, Brightdesk Wiki and Brightdesk Suite. 32 files are made here, most recently on 21 December 2026 with the new product icons. The files are mirrored here so the shared asset library can offer a single, browsable home.

## Important distinctions

- **Redrawn files are owned here.** The ten product windows, ten product banners, Suite Home, the Suite map and the ten product guides start here and are copied out to the other repositories. Do not overwrite them from those repositories. See the [artwork record](app-screens.md#redrawn-artwork).
- Product icons are exact copies from the product repositories.
- Product windows and Suite Home are vector drawings of the real products. They are **not** verified screenshots and do not prove that a feature works.
- The Wiki workflow, the privacy diagram and the Wiki social graphic are sourced from Brightdesk-Wiki. Documentation diagrams are not customer product screenshots.
- None of these copied files is automatically approved for redistribution in customer installers. The approved distribution registry `assets/manifest.json` remains the authority and is unchanged.
- Mirrored files are never redrawn, restyled or recoloured. The source Git blob SHA is recorded for exact comparison.
- The ten product icons and the Office Suite native application mark were redrawn on 20 December 2026, in the finish the owner chose (colour tiles). Each file here is identical to the one in its source repository.
- The source path and Git blob SHA make each original content version traceable.

## Brightdesk identity

| Type | Library file | Source | Source Git blob SHA |
| --- | --- | --- | --- |
| Office Suite wordmark | `assets/branding/brightdesk-logo.svg` | [Brightdesk-suite/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/brand/brightdesk-logo.svg) | `2a79fb24c24d07d08cce24ee577cd086cb366bfc` |
| Standalone Pages/Sheets product wordmark | `assets/branding/brightdesk-product-logo.svg` | [Brightdesk-Pages/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/brand/brightdesk-logo.svg), identical to [Brightdesk-Sheets/assets/brand/brightdesk-logo.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/brand/brightdesk-logo.svg) | `bb22a303ca57a1da68f421e4281373c234fe4fbf` |
| Shared standalone-product mark (Pages, Sheets, Decks, Notes, Database, Forms, Lists and Planner) | `assets/branding/brightdesk-mark.svg` | [Brightdesk-Pages/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/src/assets/brand/brightdesk-mark.svg); current matching copies checked in the other seven named product repositories | `24c72ae085eed38fe4fdd8ffd36f7ac8b79286d5` |
| Brightdesk Office Suite native application mark | `assets/branding/brightdesk-suite-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-suite-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-suite-mark.svg) | `28ea9b7db5079b8ecdd920f41dcc368603bab6f0` |
| Brightdesk Office Suite secondary mark | `assets/branding/brightdesk-suite-secondary-mark.svg` | [Brightdesk-suite/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/src/assets/brand/brightdesk-mark.svg) | `24c72ae085eed38fe4fdd8ffd36f7ac8b79286d5` |
| To Do/Workspace standalone-product mark variant | `assets/branding/brightdesk-mark-todo-workspace.svg` | [Brightdesk-To-Do/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/mark.svg), identical to [Brightdesk-Workspace/assets/branding/mark.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/mark.svg) | `bf9a5f305c1b35cda2927082faf6feb9d3b8d06d` |

**Wordmark and mark source history:** On 21 December 2026 the owner approved redrawing every Brightdesk logo to match the new Office Suite icon. The Office Suite wordmark now mirrors the current Suite source at blob `2a79fb24c24d07d08cce24ee577cd086cb366bfc`; the earlier drawing remains in Git history and in the dated archive registers. The Pages and Sheets standalone wordmark is a distinct, byte-identical current source at blob `bb22a303ca57a1da68f421e4281373c234fe4fbf`. Eight standalone products and the Suite secondary mark use the shared mark at blob `24c72ae085eed38fe4fdd8ffd36f7ac8b79286d5`; To Do and Workspace use the same drawing without shading at `bf9a5f305c1b35cda2927082faf6feb9d3b8d06d`. Preserve the identity files as separate assets where their source identity differs.

## Product artwork provenance

| Asset type | Library file | Original source | Source Git blob SHA |
| --- | --- | --- | --- |
| Product icon | `assets/product-icons/pages.svg` | [Brightdesk-Pages/assets/icons/pages.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/icons/pages.svg) | `d48f29ead16bc5d9529577d6564d1e07ae14bdc1` |
| Product window | `assets/product-previews/pages.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/pages.svg) | `7da0167e9f8ee1426f99cd969af83b5cadd0add3` |
| Social banner | `assets/social-previews/pages.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/pages.svg) | `c25ebcc120a10b0c123c28a3a45f4cb6f33ec0fd` |
| Product icon | `assets/product-icons/sheets.svg` | [Brightdesk-Sheets/assets/icons/sheets.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/icons/sheets.svg) | `9080e7740553d190c09d02fb7bec1f838859019b` |
| Product window | `assets/product-previews/sheets.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/sheets.svg) | `c3fa3bdedb1e41f94b7f01d248a0d121951b222e` |
| Social banner | `assets/social-previews/sheets.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/sheets.svg) | `c6dc2e45706011ccd36cedfa2bd07eb8d5f98482` |
| Product icon | `assets/product-icons/decks.svg` | [Brightdesk-Decks/src/branding/icons/decks.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/src/branding/icons/decks.svg) | `0b16c15d5da5d7761d448683edff752b732e1d90` |
| Product window | `assets/product-previews/decks.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/decks.svg) | `50967f0b1e51674f160a032eba1d1a5d5bc22507` |
| Social banner | `assets/social-previews/decks.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/decks.svg) | `af2ebbda5c7c02449b21eedf78ffb0ebd9c67cce` |
| Product icon | `assets/product-icons/notes.svg` | [Brightdesk-Notes/src/branding/icons/notes.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/src/branding/icons/notes.svg) | `985e731aecb0bd77b86a2a7b31b61d46c825c97d` |
| Product window | `assets/product-previews/notes.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/notes.svg) | `a65da283ec423180356e9825e06a9b10bdf9498e` |
| Social banner | `assets/social-previews/notes.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/notes.svg) | `761ef4239740eda532c65e16a317125a799e8b07` |
| Product icon | `assets/product-icons/database.svg` | [Brightdesk-Database/src/branding/icons/database.svg](https://github.com/conz20/Brightdesk-Database/blob/main/src/branding/icons/database.svg) | `76c1f4a982af16db0a73546039c93a5b40e85efb` |
| Product window | `assets/product-previews/database.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/database.svg) | `9478bc1f280972cc949e1cda76da3dc6c17a6668` |
| Social banner | `assets/social-previews/database.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/database.svg) | `f940171a727f95149b844bfc7c56bef04db292c2` |
| Product icon | `assets/product-icons/forms.svg` | [Brightdesk-Forms/src/branding/icons/forms.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/src/branding/icons/forms.svg) | `f4ed6f04bd842fa0e828ea3675ce9e19372f0a61` |
| Product window | `assets/product-previews/forms.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/forms.svg) | `c0a1fc0f6650821ada6ebb06b07df15b16bef067` |
| Social banner | `assets/social-previews/forms.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/forms.svg) | `f815600ae65fd7c4bdf04809872bda5015082cb9` |
| Product icon | `assets/product-icons/lists.svg` | [Brightdesk-Lists/assets/branding/icons/lists.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/branding/icons/lists.svg) | `65516533d68c82b0bbad3316f2e05e484370623d` |
| Product window | `assets/product-previews/lists.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/lists.svg) | `02c3bcdbffd1e1e3c9ba23a9f76397a20237d561` |
| Social banner | `assets/social-previews/lists.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/lists.svg) | `51d8b0cc459a6d3c21aeebbf575c57f7d39ae559` |
| Product icon | `assets/product-icons/planner.svg` | [Brightdesk-Planner/assets/branding/icons/planner.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/branding/icons/planner.svg) | `51d6a84f3b52064be34bc1bc265d3688e1e0201b` |
| Product window | `assets/product-previews/planner.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/planner.svg) | `18e5fbd02295c2c748d832237e0011d7dcdff881` |
| Social banner | `assets/social-previews/planner.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/planner.svg) | `80ec642783cf019c01fcecb7272ba72cd50e0792` |
| Product icon | `assets/product-icons/todo.svg` | [Brightdesk-To-Do/assets/branding/icons/to-do.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/icons/to-do.svg) | `843dc63b34cf568ad80f7eddb6b4d397a96b7d4c` |
| Product window | `assets/product-previews/todo.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/todo.svg) | `6604517f6508b434c1ecb877e3dd78010ad50d55` |
| Social banner | `assets/social-previews/todo.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/todo.svg) | `fefce61170880fcc09bbd6350372895c8eae9a18` |
| Product icon | `assets/product-icons/workspace.svg` | [Brightdesk-Workspace/assets/branding/icons/workspace.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/icons/workspace.svg) | `19cb815db61803244e05a956f1c05e9ccd4d9484` |
| Product window | `assets/product-previews/workspace.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/product-previews/workspace.svg) | `609f48cea9888ab3ddb330c5d67d8bbb0397acd7` |
| Social banner | `assets/social-previews/workspace.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/social-previews/workspace.svg) | `6e7f865e10adf948bcc31e1a5867d23a1c58a526` |

## Brightdesk Wiki and Suite artwork

The Wiki workflow, the privacy diagram and the Wiki social graphic are mirrored from Brightdesk-Wiki at commit `1e66d49ebcb8085845aa5ed7dab8d83738511fc9`. The rows marked "Made in this repository" are owned here.

| Asset type | Library file | Canonical source | Source Git blob SHA |
| --- | --- | --- | --- |
| Suite Home window | `assets/suite-previews/brightdesk-home.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/assets/suite-previews/brightdesk-home.svg) | `66f8bb300bdf873f342e8e330a3f134656643b6e` |
| Wiki social graphic | `assets/social-previews/help-site.svg` | [Brightdesk-Wiki/docs/assets/images/brightdesk-help-social.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/docs/assets/images/brightdesk-help-social.svg) | `d388fbb552f93829a53ee5df29cf934a433bd2f6` |
| Suite map | `docs/media/brightdesk-suite-map.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/brightdesk-suite-map.svg) | `0873efa2571253b0f73715f6a05a86c32aecc04c` |
| Wiki workflow | `docs/media/help-workflow.svg` | [Brightdesk-Wiki/assets/illustrations/help-workflow.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/help-workflow.svg) | `5d189f0cef83f2d55fb80446f1373da9715dc0eb` |
| Offline-first privacy diagram | `docs/media/offline-first-privacy.svg` | [Brightdesk-Wiki/assets/illustrations/offline-first-privacy.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/assets/illustrations/offline-first-privacy.svg) | `f203fe28dd336985a818b43de598859341fd30ad` |
| Product guide — Pages | `docs/media/guide-pages.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-pages.svg) | `f9e15f60141fac2dda6bd3a12ab5667c6fd3d0a7` |
| Product guide — Sheets | `docs/media/guide-sheets.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-sheets.svg) | `9463f4f1317e0ea4ab110b83957a2428e5be5efb` |
| Product guide — Decks | `docs/media/guide-decks.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-decks.svg) | `36c6b35af57ef2fb99b8851b1f034250ba1ea577` |
| Product guide — Notes | `docs/media/guide-notes.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-notes.svg) | `2288220be486a746268befdd9a8cfc36553c6eff` |
| Product guide — Database | `docs/media/guide-database.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-database.svg) | `813311149e26713b63bfcc367e84a2afc3e4bfb9` |
| Product guide — Forms | `docs/media/guide-forms.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-forms.svg) | `ffe01b6100124e2732b50e525925c9e825e19085` |
| Product guide — Lists | `docs/media/guide-lists.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-lists.svg) | `13ce6c859fdaff2403220bf57b647f0324136d06` |
| Product guide — Planner | `docs/media/guide-planner.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-planner.svg) | `5c092305194fb0d5e4e81f4cb228f31b5d3acbc4` |
| Product guide — To Do | `docs/media/guide-to-do.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-to-do.svg) | `e7bbc7419a8926997fd3d325043fb7325455b241` |
| Product guide — Workspace | `docs/media/guide-workspace.svg` | Made in this repository on 21 December 2026. [Previous version](https://github.com/conz20/Brightdesk-Assets/blob/e2fe198/docs/media/guide-workspace.svg) | `9b2ad6d3c4375899091171050d52c4885badf04d` |

The Suite Home asset is a vector drawing of the real window, **not a verified screenshot**. The Wiki graphics are documentation/social artwork. None of these files has been added to the distributable manifest or approved for customer installer bundling.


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
| Brightdesk-Wiki | Ten earlier Wiki product icons, ten workflow illustrations, suite/workflow/privacy diagrams, Wiki social graphic and favicon | The Wiki now uses the shared product icons; its earlier icons are kept for reference |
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
| `assets/source-mirrors/archives/brightdesk-archive-mark.svg` | [Brightdesk-Archives/assets/brightdesk-archive-mark.svg](https://github.com/conz20/Brightdesk-Archives/blob/main/assets/brightdesk-archive-mark.svg) | `06b92ebecaff20dadda2eba30fcc7903906e525b` |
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
| `assets/source-mirrors/wiki/brightdesk-help-favicon.svg` | [Brightdesk-Wiki/docs/favicon.svg](https://github.com/conz20/Brightdesk-Wiki/blob/main/docs/favicon.svg) | `27a015c57fdee9523fdbfa633bdb2642a072f537` |

The ten Wiki icons listed above are the earlier set, kept for reference. The links open the newer files, because since 20 December 2026 the Wiki uses the same ten icons as the products. The favicon still matches the Wiki at commit `1e66d49ebcb8085845aa5ed7dab8d83738511fc9`. The Archives diagram contains an explicit implementation-in-progress label and is retained as source artwork only. No newly mirrored file is added to `assets/manifest.json`; none gains customer installer approval by being mirrored.

The Fonts repository remains the authoritative home for font binaries and licences. The shared catalogue records that ownership rather than creating another uncontrolled font distribution point. Vendored font copies and repeated product-level copies are not duplicated in this repository.


## Source sync — 2 January 2027

The [2 January 2027 source sync](source-sync-2027-01-02.md) updated the Archives emblem above and added the files below, each copied unchanged from its source. The Archives recovery diagram stays at its earlier version because the current one embeds fonts and photographs; see the sync record.

### Suite window pictures (drawings, not verified screenshots)

| Library file | Source repository/path | Source Git blob SHA |
| --- | --- | --- |
| `assets/source-mirrors/suite/brightdesk-apps.svg` | [Brightdesk-suite/assets/product-experience/brightdesk-apps.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-apps.svg) | `836b306eb662a746d2c5e814bf25892259588513` |
| `assets/source-mirrors/suite/brightdesk-files.svg` | [Brightdesk-suite/assets/product-experience/brightdesk-files.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-files.svg) | `4cecb4b330d049912e4232d830560cd60afbde12` |
| `assets/source-mirrors/suite/brightdesk-home.svg` | [Brightdesk-suite/assets/product-experience/brightdesk-home.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-home.svg) | `09fd999643bbef04e619b2d4cc8478aad171f42b` |
| `assets/source-mirrors/suite/brightdesk-home-dark.svg` | [Brightdesk-suite/assets/product-experience/brightdesk-home-dark.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-home-dark.svg) | `c70c80e87a1e08596a746777708a947c9fe73997` |
| `assets/source-mirrors/suite/brightdesk-home-window.svg` | [Brightdesk-suite/assets/product-experience/brightdesk-home-window.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-home-window.svg) | `6d8cdc8b7fe116dbd77437e04492e51c99dc9fe7` |
| `assets/source-mirrors/suite/brightdesk-settings.svg` | [Brightdesk-suite/assets/product-experience/brightdesk-settings.svg](https://github.com/conz20/Brightdesk-suite/blob/main/assets/product-experience/brightdesk-settings.svg) | `36e4585e982602ae11d8f4605cdf53c6f495d88e` |

### macOS installer window backgrounds

| Library file | Source repository/path | Source Git blob SHA |
| --- | --- | --- |
| `assets/installer-backgrounds/suite/background.png` | [Brightdesk-suite/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-suite/blob/main/installer/mac-window/background.png) | `894f488a44d825055719c7f7f45c60127d44811b` |
| `assets/installer-backgrounds/suite/background-2x.png` | [Brightdesk-suite/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-suite/blob/main/installer/mac-window/background@2x.png) | `b4ff49e7f89f7eedb4279ef49192883d03cc355e` |
| `assets/installer-backgrounds/pages/background.png` | [Brightdesk-Pages/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Pages/blob/main/installer/mac-window/background.png) | `3fc30757900fc0ab861803476311e1b90a971d6a` |
| `assets/installer-backgrounds/pages/background-2x.png` | [Brightdesk-Pages/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Pages/blob/main/installer/mac-window/background@2x.png) | `99198eaef010803b9dac2644fe494cd8cfd9b9c8` |
| `assets/installer-backgrounds/sheets/background.png` | [Brightdesk-Sheets/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Sheets/blob/main/installer/mac-window/background.png) | `97aba96b5934887fedd56657ac403f13442fb9f2` |
| `assets/installer-backgrounds/sheets/background-2x.png` | [Brightdesk-Sheets/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Sheets/blob/main/installer/mac-window/background@2x.png) | `9b8b31982ace2765af1833c2f8b5067c4ee01211` |
| `assets/installer-backgrounds/decks/background.png` | [Brightdesk-Decks/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Decks/blob/main/installer/mac-window/background.png) | `f9f40b6af626a00c548893d4ff8ff32ec686cd10` |
| `assets/installer-backgrounds/decks/background-2x.png` | [Brightdesk-Decks/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Decks/blob/main/installer/mac-window/background@2x.png) | `e428bf5a55c208b42921a2a1883260e98c5510da` |
| `assets/installer-backgrounds/notes/background.png` | [Brightdesk-Notes/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Notes/blob/main/installer/mac-window/background.png) | `75dbde96a473cb298b6f9afc7ff585141da3cdb8` |
| `assets/installer-backgrounds/notes/background-2x.png` | [Brightdesk-Notes/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Notes/blob/main/installer/mac-window/background@2x.png) | `0b6dd494d920bc0b8f47e8421fed68c4fba73d52` |
| `assets/installer-backgrounds/database/background.png` | [Brightdesk-Database/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Database/blob/main/installer/mac-window/background.png) | `1c7ee7b88337d46de08106c7e0fa58a397a8ad54` |
| `assets/installer-backgrounds/database/background-2x.png` | [Brightdesk-Database/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Database/blob/main/installer/mac-window/background@2x.png) | `e1866b2224f639b0b0fb977ca08542082924d840` |
| `assets/installer-backgrounds/forms/background.png` | [Brightdesk-Forms/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Forms/blob/main/installer/mac-window/background.png) | `15fb6815ab9eb0520a1a51840b3d3e6d787b7e5f` |
| `assets/installer-backgrounds/forms/background-2x.png` | [Brightdesk-Forms/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Forms/blob/main/installer/mac-window/background@2x.png) | `afdd9be1da097478faa05056abb4e5d7094eff56` |
| `assets/installer-backgrounds/lists/background.png` | [Brightdesk-Lists/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Lists/blob/main/installer/mac-window/background.png) | `1722272587e7dd921c282c22e68e6568c80518f6` |
| `assets/installer-backgrounds/lists/background-2x.png` | [Brightdesk-Lists/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Lists/blob/main/installer/mac-window/background@2x.png) | `f483ed8284131908b4cad3f1985c68d16f5b52d5` |
| `assets/installer-backgrounds/planner/background.png` | [Brightdesk-Planner/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Planner/blob/main/installer/mac-window/background.png) | `84de696df165c163da250da1f3713654a67ceec5` |
| `assets/installer-backgrounds/planner/background-2x.png` | [Brightdesk-Planner/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Planner/blob/main/installer/mac-window/background@2x.png) | `143bdfda10d011faffdab05abbbf41e860a109fb` |
| `assets/installer-backgrounds/todo/background.png` | [Brightdesk-To-Do/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-To-Do/blob/main/installer/mac-window/background.png) | `620316d8e94116a62a15bbcb5f5c02816fd1be2c` |
| `assets/installer-backgrounds/todo/background-2x.png` | [Brightdesk-To-Do/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-To-Do/blob/main/installer/mac-window/background@2x.png) | `60454bbd18c2348114754d719e505c7a8002b57c` |
| `assets/installer-backgrounds/workspace/background.png` | [Brightdesk-Workspace/installer/mac-window/background.png](https://github.com/conz20/Brightdesk-Workspace/blob/main/installer/mac-window/background.png) | `d7e0e4a04d229ff5b7df5f944c5c66d00e3c36c3` |
| `assets/installer-backgrounds/workspace/background-2x.png` | [Brightdesk-Workspace/installer/mac-window/background@2x.png](https://github.com/conz20/Brightdesk-Workspace/blob/main/installer/mac-window/background@2x.png) | `055b0bbee86d5ec92f05e6e772b21dd2a70b7c25` |

None of these files is added to `assets/manifest.json` or approved for customer installers by being mirrored.

## Updating the mirrors

When a product repository changes one of these source assets, update the matching file here from the new source version and update its source Git blob SHA in this catalog. Do not alter the mirrored artwork locally in a way that makes it diverge from the product source. If a central-only adaptation is needed, store it separately and label it as an adaptation.
