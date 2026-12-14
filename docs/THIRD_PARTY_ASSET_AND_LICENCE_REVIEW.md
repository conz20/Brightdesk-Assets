# Third-party asset and licence review

**Source snapshot:** `storytold/artcraft`, tag `artcraft-v0.41.1`, commit `07ebde1454d4bc99f0d9add90618fb4d871f6b1d`.

## Brightdesk asset ownership

Brightdesk-Assets remains the source of truth for original Brightdesk product icons, branding, diagrams, artwork previews, screenshot provenance and rights evidence. No ArtCraft logo, wordmark, provider mark, product screenshot or branded artwork is approved for Brightdesk product use.

## Licence distinction

The ArtCraft repository advertises dual licensing of its own code under MIT OR Apache-2.0. That grant must not be treated as a blanket licence for every binary or file in the repository. Its NOTICE identifies third-party materials with separate terms and lists assets that are excluded from the general code licence.

Examples identified in that notice include:
- service/provider logos and trademarks;
- third-party sound effects and game audio;
- meme imagery and likenesses;
- skybox textures;
- motion-capture assets and character renders;
- icon/font packages that have their own licences.

Those assets must not be imported unless the exact file has a separate, reviewed redistribution grant that permits Brightdesk's intended use.

## Font exception

The Archivo, Geist Mono and Inter variable-font binaries are separately licensed under SIL Open Font License 1.1. They are already present in Brightdesk-Fonts. Exact font licence notices and family provenance remain in that repository; the Inter source notice has also been retained separately. The font names and original copyright notices must remain intact.

## Rights-evidence rules

Every new visual file must have:
- an exact source repository, path and immutable revision;
- a file identity/checksum;
- the applicable licence and copyright notice;
- evidence that redistribution, modification and software bundling are allowed;
- a Brightdesk use case and destination path;
- review for trademarks, recognizable third-party characters, people, brands or other restrictions.

Do not strip attribution or copyright notices to make an asset appear brand-neutral. Removing product branding and preserving legal attribution are separate requirements.

## Status

No ArtCraft product artwork, screenshots, logos, sounds, memes, skyboxes, provider marks or third-party visual assets were copied into Brightdesk-Assets. The existing Brightdesk artwork remains original and authoritative.

## ArtCraft icon-source review

The tagged source file `frontend/libs/icons/src/lib/brand-icons.tsx` (blob `20fc2064f5ab34b91dfdb54d9efa76bac39eeddd`) states that its path data comes from Font Awesome Free 6.x `free-brands-svg-icons` under CC BY 4.0. The inspected file defines recognizable brand marks such as Apple, Discord, GitHub, Instagram, LinkedIn and Linux.

These are brand logos, not generic unbranded interface glyphs. They were not copied to Brightdesk-Assets or Design-System, consistent with Brightdesk's original identity and the exclusion of ArtCraft/provider/third-party logos. The source's CC BY attribution statement does not remove trademark or brand-use considerations; do not silently convert these paths into Brightdesk product logos.
