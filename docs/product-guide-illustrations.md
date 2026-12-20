# Product guide and Help illustration provenance

**Last refreshed:** 21 December 2026

## Purpose and boundary

This record tracks ten current Brightdesk product-guide illustrations and three additional Brightdesk Wiki diagrams that began as copies from the official Brightdesk-Wiki repository. Each product-guide illustration explains a simple three-step workflow for one of the ten approved customer products.

These SVGs are **documentation illustrations only**. They are not screenshots from running applications, verified UI captures, proof of feature implementation, or distributable customer product assets. They are not listed in `assets/manifest.json`. Genuine screenshots require a tested live build and exact source/workflow provenance as defined in [asset governance](asset-governance.md).

## Made here since 20 December 2026

The ten product guides and the Suite map use the product colours and, since 21 December 2026, the new product icons. Their drawings and words are the same as the originals. They start here and are copied to the Wiki. The Wiki copies leave out the logo in the corner, because the public Wiki allows only simple drawings without gradients. The table below records the Wiki versions they came from. Their current fingerprints are in the [artwork record](app-screens.md#redrawn-artwork).

## Original source

- Repository: [conz20/Brightdesk-Wiki](https://github.com/conz20/Brightdesk-Wiki)
- Source branch: `main`
- Exact source revision checked: [`03b60c4450cb6039bbb9534bb08afc5b41c5b22e`](https://github.com/conz20/Brightdesk-Wiki/commit/03b60c4450cb6039bbb9534bb08afc5b41c5b22e)
- Product-guide source directory: `assets/illustrations/workflows/`
- Additional Help illustration directory: `assets/illustrations/`
- Destination directory: `Brightdesk-Assets/docs/media/`

## Product-guide file mapping

| Product | Current source file | Source blob | Shared library file |
| --- | --- | --- | --- |
| Pages | `assets/illustrations/workflows/guide-pages.svg` | `393eeaaac230cbba236703b48230d01ff56a703c` | `docs/media/guide-pages.svg` |
| Sheets | `assets/illustrations/workflows/guide-sheets.svg` | `434709492beb61a4dc4d485979d644e50f678531` | `docs/media/guide-sheets.svg` |
| Decks | `assets/illustrations/workflows/guide-decks.svg` | `7b682046f50e30ac4da5915fc8153dd2650362b7` | `docs/media/guide-decks.svg` |
| Notes | `assets/illustrations/workflows/guide-notes.svg` | `3cad50a0de574ba1d92da364e21df0db31d1160a` | `docs/media/guide-notes.svg` |
| Database | `assets/illustrations/workflows/guide-database.svg` | `7182688f06f09f5c4d86fd845249cce604297cf1` | `docs/media/guide-database.svg` |
| Forms | `assets/illustrations/workflows/guide-forms.svg` | `f4ace4a4acbb7da5bb25e26cd9aea960656b7255` | `docs/media/guide-forms.svg` |
| Lists | `assets/illustrations/workflows/guide-lists.svg` | `7770015fe6158f87ad8651bfacc3b2844d3b815d` | `docs/media/guide-lists.svg` |
| Planner | `assets/illustrations/workflows/guide-planner.svg` | `17c8a8309acb3669d64313126bcfd9e237ecccbe` | `docs/media/guide-planner.svg` |
| To Do | `assets/illustrations/workflows/guide-to-do.svg` | `7f92168ec96c7075cf14bd9f5f5d4290e7a254f3` | `docs/media/guide-to-do.svg` |
| Workspace | `assets/illustrations/workflows/guide-workspace.svg` | `fe31371e5b4b553c08ee9e51d50e3bc607acded3` | `docs/media/guide-workspace.svg` |

## Additional Help diagrams

| Diagram | Current source file | Source blob | Shared library file |
| --- | --- | --- | --- |
| Brightdesk Suite map | `assets/illustrations/brightdesk-suite-map.svg` | `e26de2f2e4c13a61cc73f502406801c6b534efc1` | `docs/media/brightdesk-suite-map.svg` |
| Wiki workflow | `assets/illustrations/help-workflow.svg` | `5d189f0cef83f2d55fb80446f1373da9715dc0eb` | `docs/media/help-workflow.svg` |
| Local-first privacy model | `assets/illustrations/offline-first-privacy.svg` | `f203fe28dd336985a818b43de598859341fd30ad` | `docs/media/offline-first-privacy.svg` |

The separate Wiki social graphic is mirrored at `assets/social-previews/help-site.svg` from `docs/assets/images/brightdesk-help-social.svg` (source blob `afa81832a2f6b1872804c34791c4f137082d627e`). Both it and the Wiki workflow were refreshed on 21 December 2026 from Wiki commit `1e66d49ebcb8085845aa5ed7dab8d83738511fc9`, which carries the Brightdesk Wiki name. It is Wiki social artwork, not one of the ten product social banners.

## Validation at import

All ten updated product guides and the three added Help diagrams are validated by `test/documentation-media.test.mjs`. That check verifies the SVG namespace and viewBox, accessible title and description, absence of embedded scripts, images, foreign HTML or external resource references, balanced XML structure, README linkage, and exclusion from the distributable asset manifest.

## Approval status

- Documentation-only illustrations: yes.
- Original Brightdesk Wiki diagrams based on their current source repository and provenance: yes.
- Verified product screenshots: no.
- Approved distributable manifest entries: no.
- Customer runtime bundle assets: no.

Do not present any of these diagrams as product screenshots or as evidence that the illustrated workflow passed a real application acceptance test.
