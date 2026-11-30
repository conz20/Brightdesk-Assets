# Source-mirrored Brightdesk artwork

**Purpose:** This catalog records exact copies of artwork already maintained in the ten Brightdesk product repositories. The files are mirrored here so the shared asset library can offer a single, browsable home.

## Important distinctions

- Product icons and social banners are the source-owned images used by or published with the corresponding product repositories.
- Workspace previews are source-owned design previews and product concepts. They are **not** screenshots of running applications and do not prove that depicted features work.
- A source mirror is never automatically approved merely because it exists. The ten product icons are now separately approved for local bundling in Brightdesk Lists and Brightdesk Notes only, and the shared-library Lists mark is approved for Brightdesk Lists only. Their exact hashes, first-add source commits and project-owner approval are recorded in [the product-icon and Lists-mark rights record](rights/brightdesk-product-icons-and-lists-mark-rights.md). Product previews and social banners remain unapproved for customer-installer bundling unless separately recorded in `assets/manifest.json`.
- No file has been redrawn, restyled, recoloured or otherwise altered during this mirror operation. The source Git blob SHA is recorded for exact comparison.
- Sources were read from each listed repository's `main` branch on 2026-11-14. The source path and Git blob SHA make the original content traceable.



## Product-icon and Lists-mark rights approval update - 30 November 2026

The Brightdesk project owner has explicitly approved the ten original product icons for local bundling in Brightdesk Lists and Brightdesk Notes customer desktop installers. The existing shared-library Brightdesk mark is approved for Brightdesk Lists only. This is a deliberately limited consumer scope; it does not approve the Lists mark for Notes or approve the ten icons for the other eight standalone products through this record.

The source history records Conz as author and committer of the first-add commit for every icon and the Lists mark on 4 November 2026. The source repositories, immutable first-add commits, original paths, Git blob IDs and exact SHA-256 file hashes are listed in [the rights record](rights/brightdesk-product-icons-and-lists-mark-rights.md). The current PR #31 and PR #47 copies were independently compared with the canonical Assets blobs and matched exactly.

The eight placeholder illustrations retain their separate rights record. This update does not approve product workspace previews, social banners, other brand marks, screenshots or any other mirrored file.

## Brightdesk identity

| Type | Library file | Source | Source Git blob SHA |
| --- | --- | --- | --- |
| Historical Suite wordmark snapshot | `assets/branding/brightdesk-logo.svg` | [Brightdesk-Pages/assets/brand/brightdesk-logo.svg at 14 November 2026 source commit](https://github.com/conz20/Brightdesk-Pages/blob/5f2236e55d1ecdf88e9e673bd60946cd8dd7eef2/assets/brand/brightdesk-logo.svg) | `912e04ca6b06c48269138e0831a7aa1b49175312` |
| Mark | `assets/branding/brightdesk-mark.svg` | [Brightdesk-Pages/src/assets/brand/brightdesk-mark.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/src/assets/brand/brightdesk-mark.svg) | `5a9f9bc0da0ad4888865e79de2a42f688f2a53d5` |

**Wordmark source history:** This library file is an unchanged historical mirror of the Brightdesk-Pages wordmark as it existed on 14 November 2026 (source commit `5f2236e55d1ecdf88e9e673bd60946cd8dd7eef2`, source blob `912e04ca6b06c48269138e0831a7aa1b49175312`). On 28 November 2026, Brightdesk-Pages and Brightdesk-Sheets changed their root `assets/brand/brightdesk-logo.svg` files to a different standalone-product lockup (520 × 160, capitalised “Brightdesk”, without the `OFFICE SUITE` descriptor); both current files have blob `8a89d2c5d8b7997ebde3e38b293adec4521b1374`. The source links for the current product files are [Pages](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/brand/brightdesk-logo.svg) and [Sheets](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/brand/brightdesk-logo.svg). This historical library mirror is not a current byte-for-byte mirror of either product's main branch. Keep the two identities distinct: do not replace the shared Suite wordmark with the standalone-product lockup unless a separate brand decision approves that change.

## Product artwork provenance

| Asset type | Library file | Original source | Source Git blob SHA |
| --- | --- | --- | --- |
| Product icon | `assets/product-icons/pages.svg` | [Brightdesk-Pages/assets/icons/pages.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/icons/pages.svg) | `8e4cb35ea5918f62d2102775b1f5608eb59d64f8` |
| Workspace preview | `assets/product-previews/pages.svg` | [Brightdesk-Pages/assets/previews/pages-workspace.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/previews/pages-workspace.svg) | `23304786b7ef0efdc1284c7edb456a43f1553d8c` |
| Social banner | `assets/social-previews/pages.svg` | [Brightdesk-Pages/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Pages/blob/main/assets/social-preview.svg) | `93ff885a7d0aca2b14a79a31dd6387acfe33145a` |
| Product icon | `assets/product-icons/sheets.svg` | [Brightdesk-Sheets/assets/icons/sheets.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/icons/sheets.svg) | `3765d1a63bcf205fec4af0ea69940ac07c2bb6db` |
| Workspace preview | `assets/product-previews/sheets.svg` | [Brightdesk-Sheets/assets/previews/sheets-workspace.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/previews/sheets-workspace.svg) | `fec0e85f4f13abef89196429f903d2d67776fe1b` |
| Social banner | `assets/social-previews/sheets.svg` | [Brightdesk-Sheets/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Sheets/blob/main/assets/social-preview.svg) | `93bee927a35814426e6a23e762d4317ffd3be383` |
| Product icon | `assets/product-icons/decks.svg` | [Brightdesk-Decks/src/branding/icons/decks.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/src/branding/icons/decks.svg) | `49e17f01dd97e0d2e300166c82b60d5ff097edd5` |
| Workspace preview | `assets/product-previews/decks.svg` | [Brightdesk-Decks/src/branding/previews/slides.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/src/branding/previews/slides.svg) | `fd2ed65bcf0b8dd32e0602befde12a1e538eb01a` |
| Social banner | `assets/social-previews/decks.svg` | [Brightdesk-Decks/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Decks/blob/main/assets/social-preview.svg) | `0067a43ff091a2ca864a16d5234a90266d74ba14` |
| Product icon | `assets/product-icons/notes.svg` | [Brightdesk-Notes/src/branding/icons/notes.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/src/branding/icons/notes.svg) | `3a9332cef159babab6a5bd4642fec0d9e13e7e5f` |
| Workspace preview | `assets/product-previews/notes.svg` | [Brightdesk-Notes/src/branding/previews/notes.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/src/branding/previews/notes.svg) | `4f2cd74a5cbc36e35fdc4cd624a5dcbfb193293e` |
| Social banner | `assets/social-previews/notes.svg` | [Brightdesk-Notes/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Notes/blob/main/assets/social-preview.svg) | `c4199aedb33f834ef2a8b2410e79428f1c9f2238` |
| Product icon | `assets/product-icons/database.svg` | [Brightdesk-Database/src/branding/icons/database.svg](https://github.com/conz20/Brightdesk-Database/blob/main/src/branding/icons/database.svg) | `3dfc2df71ddde40e16f501f1d36f83ad91d52c57` |
| Workspace preview | `assets/product-previews/database.svg` | [Brightdesk-Database/src/branding/previews/database.svg](https://github.com/conz20/Brightdesk-Database/blob/main/src/branding/previews/database.svg) | `52105007d9bbd7f9c74307738db67a343397aec9` |
| Social banner | `assets/social-previews/database.svg` | [Brightdesk-Database/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Database/blob/main/assets/social-preview.svg) | `fecd52b777349e80c5b569dfe444be5d2ee517e9` |
| Product icon | `assets/product-icons/forms.svg` | [Brightdesk-Forms/src/branding/icons/forms.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/src/branding/icons/forms.svg) | `71b9c017ac89c6b2a86b52c9f0c168d38da65fb4` |
| Workspace preview | `assets/product-previews/forms.svg` | [Brightdesk-Forms/src/branding/previews/forms.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/src/branding/previews/forms.svg) | `b8bab38883a2920d9fb502567143105c65de112d` |
| Social banner | `assets/social-previews/forms.svg` | [Brightdesk-Forms/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Forms/blob/main/assets/social-preview.svg) | `6688920eeb87550cdcd391f011cd3194176c0c71` |
| Product icon | `assets/product-icons/lists.svg` | [Brightdesk-Lists/assets/branding/icons/lists.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/branding/icons/lists.svg) | `10034aab944ffc94b6027b600b06beb5cce465b6` |
| Workspace preview | `assets/product-previews/lists.svg` | [Brightdesk-Lists/assets/previews/lists.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/previews/lists.svg) | `91d08eb9d06ef1b8e8263ec3de3a53362bc648dc` |
| Social banner | `assets/social-previews/lists.svg` | [Brightdesk-Lists/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Lists/blob/main/assets/social-preview.svg) | `86e5e5f656b27addfd346c3eff8dbc4efe764621` |
| Product icon | `assets/product-icons/planner.svg` | [Brightdesk-Planner/assets/branding/icons/planner.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/branding/icons/planner.svg) | `c5781db09487556b62a38e935afa05a9789be890` |
| Workspace preview | `assets/product-previews/planner.svg` | [Brightdesk-Planner/assets/previews/planner.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/previews/planner.svg) | `0e5ddd4173c06c9c21a794467ace93ee3e0d4d12` |
| Social banner | `assets/social-previews/planner.svg` | [Brightdesk-Planner/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Planner/blob/main/assets/social-preview.svg) | `d8e676258f86415667ad4cd6e769c51c9b0c4c68` |
| Product icon | `assets/product-icons/todo.svg` | [Brightdesk-To-Do/assets/branding/icons/to-do.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/branding/icons/to-do.svg) | `8856d1365bdc600780f99e8baa3d359e8e78fd0f` |
| Workspace preview | `assets/product-previews/todo.svg` | [Brightdesk-To-Do/assets/previews/to-do.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/previews/to-do.svg) | `f273ed2df2a668ed6678f06d21c7f2415227ec70` |
| Social banner | `assets/social-previews/todo.svg` | [Brightdesk-To-Do/assets/social-preview.svg](https://github.com/conz20/Brightdesk-To-Do/blob/main/assets/social-preview.svg) | `cc0912c03753e05f06c8479ca9b38e913542825c` |
| Product icon | `assets/product-icons/workspace.svg` | [Brightdesk-Workspace/assets/branding/icons/workspace.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/branding/icons/workspace.svg) | `79ef8dceb5f0d9a43cb2cfbc8d7a0d2a4dce96ef` |
| Workspace preview | `assets/product-previews/workspace.svg` | [Brightdesk-Workspace/assets/previews/workspace.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/previews/workspace.svg) | `2033fc5b28630a34f18dea768e2fb46ffce3b602` |
| Social banner | `assets/social-previews/workspace.svg` | [Brightdesk-Workspace/assets/social-preview.svg](https://github.com/conz20/Brightdesk-Workspace/blob/main/assets/social-preview.svg) | `5ea9af0fd8b69bd9fa723af6725c37ed5703cdf3` |

## Updating the mirrors

When a product repository changes one of these source assets, update the matching file here from the new source version and update its source Git blob SHA in this catalog. Do not alter the mirrored artwork locally in a way that makes it diverge from the product source. If a central-only adaptation is needed, store it separately and label it as an adaptation.
