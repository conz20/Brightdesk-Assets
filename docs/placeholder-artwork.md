# Brightdesk placeholder artwork

Status: original Brightdesk artwork; approved for local bundling in Brightdesk Suite and all ten products (2026-11-29).

## Purpose

This collection provides consistent visual fallbacks for empty or unavailable media slots across Brightdesk Suite and the ten customer products. It is not a product, image-hosting service, generated-image API or runtime network dependency.

The artwork is original, hand-authored SVG source created for Brightdesk on 29 November 2026. The files were drawn from basic geometric shapes. No source files, icons, illustrations or other artwork were copied from Storytold Artcraft or another third-party project. The reference repository was reviewed for its repository structure only.

## Artwork

| File | Intended use |
| --- | --- |
| [image.svg](../assets/placeholders/image.svg) | Missing or unavailable image thumbnails |
| [document.svg](../assets/placeholders/document.svg) | Document thumbnails and empty document previews |
| [spreadsheet.svg](../assets/placeholders/spreadsheet.svg) | Spreadsheet thumbnails |
| [presentation.svg](../assets/placeholders/presentation.svg) | Presentation and slide thumbnails |
| [avatar.svg](../assets/placeholders/avatar.svg) | Default profile/contact avatar where a product supports one |
| [video.svg](../assets/placeholders/video.svg) | Video thumbnails |
| [audio.svg](../assets/placeholders/audio.svg) | Audio thumbnails |
| [file.svg](../assets/placeholders/file.svg) | Generic file and attachment previews |

## Rights and release status

These files are original Brightdesk SVG artwork. No external image, font, icon package, model endpoint or remote asset is used. Their source, the current OpenAI Output-ownership terms basis, owner approval scope and limitations are recorded in [the rights record](rights/placeholder-artwork-rights.md).

The manifest intentionally remains unchanged. Do not bundle these candidate files into customer installers or treat their presence in GitHub as approval. Before release, complete the Brightdesk asset-governance review, record the exact file SHA-256 values and rights evidence, add approved entries to the manifest, and run npm test plus npm run validate.

## Delivery rules

- Keep the SVGs local and bundle only after the normal asset-approval process.
- Do not load placeholder artwork from a CDN, external URL or Brightdesk-Services.
- Do not use an illustration as a genuine product screenshot or evidence of implemented functionality.
- The shared component implementation belongs in Brightdesk-Design-System; this repository owns the canonical artwork source.
- Product-specific meaning and accessibility labels must be supplied by the consuming UI. Decorative artwork must not create redundant screen-reader announcements.
