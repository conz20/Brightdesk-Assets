# Product picture and artwork record

Last updated: 20 December 2026.

## Product pictures

Twenty pictures of the ten Brightdesk products, in `assets/app-screens/`.

- **What was running:** each product's unmodified `main` source at the commit below, version 0.1.0, in Electron 45.8.0 on Linux.
- **How:** each product opened with a new profile at 1440 by 920, then was filled with sample content about a made-up community garden. No real people or data appear. The picture is the product's own window content, so it has no minimise, maximise or close buttons.
- **Sheets in dark mode** was retaken after a fix that keeps text readable on filled cells, so its source commit is newer than the light picture.
- **Status:** real product pictures, but not `verified-screenshot` under [asset governance](asset-governance.md). They are not tied to a tested installer or workflow run, and they do not cover Windows or macOS.
- **Packaging:** not in `assets/manifest.json` and not approved for customer installers.

| Product | Mode | File | Source repository | Source commit | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| Pages | light | `assets/app-screens/pages-light.png` | `conz20/Brightdesk-Pages` | `19b4830fa6a43dba0253417755001c13fdaabee2` | `7f79a5f95501731d25dafd42a4e071891cdfdde6c5b6304249a86b72e2785728` |
| Pages | dark | `assets/app-screens/pages-dark.png` | `conz20/Brightdesk-Pages` | `19b4830fa6a43dba0253417755001c13fdaabee2` | `e874928b786193420f074466ccbc54f62fe9f3c05b7c8e0b041267b671070b09` |
| Sheets | light | `assets/app-screens/sheets-light.png` | `conz20/Brightdesk-Sheets` | `f1dbd3d4ffce40ddb74f9419abdb5d812e6da745` | `f52c0e514a6f667e6770ff6e2dca477bee0bc418a0edb2eb91c83d4db7ec8afe` |
| Sheets | dark | `assets/app-screens/sheets-dark.png` | `conz20/Brightdesk-Sheets` | `be8576b2fa6791fd3908a1daffb5c84efec2630b` | `1cf015ddc763202e393d43cdeb2f78aefd6770594a0f58a07f3e6554eba4d9d7` |
| Decks | light | `assets/app-screens/decks-light.png` | `conz20/Brightdesk-Decks` | `ba4db1250c3b275e128538ada86ee76df8982719` | `dd9dff362c8c0ade4b3dcbb662bdf3e63ad2ebce2e236f459101aa3102cc4651` |
| Decks | dark | `assets/app-screens/decks-dark.png` | `conz20/Brightdesk-Decks` | `ba4db1250c3b275e128538ada86ee76df8982719` | `f92d4a2b67900a4c27712aceaba8b398aa02924aaf62fcc00434b547da7323b9` |
| Notes | light | `assets/app-screens/notes-light.png` | `conz20/Brightdesk-Notes` | `788b5a0ca8689224d387f3bfb1346a94d5e9378d` | `78ceda73b23afcac03ca561ee67ff3a7c813ab2354cf3db8089482bb2133d819` |
| Notes | dark | `assets/app-screens/notes-dark.png` | `conz20/Brightdesk-Notes` | `788b5a0ca8689224d387f3bfb1346a94d5e9378d` | `d4573341216eabdc7c9b4eb82f7bf715bc0e3f30f24faa12c28622abc1e8a510` |
| Database | light | `assets/app-screens/database-light.png` | `conz20/Brightdesk-Database` | `0fdb1d0adb32771d5f1d2234fba95f282253f0d2` | `98992063a6943f796695cc9cba322fe4de1428820387ca6c9d5fc6faecfc841d` |
| Database | dark | `assets/app-screens/database-dark.png` | `conz20/Brightdesk-Database` | `0fdb1d0adb32771d5f1d2234fba95f282253f0d2` | `8da5042bcd104f34595e901a1fe5c18027dc09801bcd27e167f3119eb855684d` |
| Forms | light | `assets/app-screens/forms-light.png` | `conz20/Brightdesk-Forms` | `283c9245fb349e87c0b56849ac9683403382e3b3` | `a874130d34a7ee0d7ff900eaf5be6ec4b7ec8ab956aecd0151d12ebe6731b8e6` |
| Forms | dark | `assets/app-screens/forms-dark.png` | `conz20/Brightdesk-Forms` | `283c9245fb349e87c0b56849ac9683403382e3b3` | `9fe31d7b7c9887551782313a33e2abd1c541af0e9057c9fbb960050cf1026a15` |
| Lists | light | `assets/app-screens/lists-light.png` | `conz20/Brightdesk-Lists` | `bf74239cb73f609f298c164c0f6258ebc88570f0` | `3982df1b8c0de7648d655e550b722c6acba1bc23383a67a51e5eb52ba0a280cb` |
| Lists | dark | `assets/app-screens/lists-dark.png` | `conz20/Brightdesk-Lists` | `bf74239cb73f609f298c164c0f6258ebc88570f0` | `3b6577733c4d980e23095b49e1292fce44b5de67b3bbe9133648c0cc374fd081` |
| Planner | light | `assets/app-screens/planner-light.png` | `conz20/Brightdesk-Planner` | `2477a1e61329557d5cb7b560884a54bb75b123db` | `d48905afc82faea27970a6903098d546d9678d2d8baecf1de337f317fe2535b8` |
| Planner | dark | `assets/app-screens/planner-dark.png` | `conz20/Brightdesk-Planner` | `2477a1e61329557d5cb7b560884a54bb75b123db` | `5863079cdf2bfd3ee2250ca132348a4eae51302dd10e893ce0ef74093dd1bf97` |
| To Do | light | `assets/app-screens/todo-light.png` | `conz20/Brightdesk-To-Do` | `0a09a35d20d0f696b65af2b79062928797cb39bb` | `021824d16b56ab8f76c23b0d2480aa510709bfc7c113316252050277d80b9987` |
| To Do | dark | `assets/app-screens/todo-dark.png` | `conz20/Brightdesk-To-Do` | `0a09a35d20d0f696b65af2b79062928797cb39bb` | `f080d50a8f0282e9028f4bbeb072d9656f0a99f6321646e1a1b20ecbd12b4612` |
| Workspace | light | `assets/app-screens/workspace-light.png` | `conz20/Brightdesk-Workspace` | `0fd1dae8484be60cca9e50592fcaaa4ef7adbc1d` | `2e662d7f22b70459dc74c47557e9542533de9e4f32cef594011f8ce802a99590` |
| Workspace | dark | `assets/app-screens/workspace-dark.png` | `conz20/Brightdesk-Workspace` | `0fd1dae8484be60cca9e50592fcaaa4ef7adbc1d` | `5b0c8fe28dbab408bed38c16caca9636181ad1189f976b826e8cee16dc12e097` |

## Redrawn artwork

On 20 December 2026 the owner asked for the README artwork to match the current products. These 32 SVG files were redrawn here. They now start here, and copies were sent to the ten product repositories, the Suite and the Wiki the same day. Change them here first, then copy them out. **Do not overwrite them from those repositories.**

- **Windows:** vector drawings made from the same running products as the light pictures above. Soft shadows and the Decks rulers are left out, because they could only be stored as embedded photos. Suite Home is from `conz20/Brightdesk-suite` commit `7b3dbc7a7e38729ee4595f6800c773d229a06637`.
- **Banners:** each product's logo, its colour from the Brightdesk visual standard, and its window.
- **Suite map and guides:** the same drawings and words as before, now with the current logos and product colours.
- **Logos:** the files in `assets/product-icons/` and `assets/branding/` were placed unchanged. The product icons were redrawn later the same day, so the pictures, windows, banners, Suite map and guides still show the earlier icons until they are made again.

| Artwork | File | Git blob SHA | Replaced version |
| --- | --- | --- | --- |
| Pages window | `assets/product-previews/pages.svg` | `7059e0efe5b8d635d052715d311ccd0fcd6a4419` | [`23304786b7ef0efdc1284c7edb456a43f1553d8c`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/pages.svg) |
| Sheets window | `assets/product-previews/sheets.svg` | `c76deb22abb06741e7bda64c4a57d617cd9fe2d2` | [`fec0e85f4f13abef89196429f903d2d67776fe1b`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/sheets.svg) |
| Decks window | `assets/product-previews/decks.svg` | `9d622a5528c67d42009cd6401da4af90f20e9f5c` | [`fd2ed65bcf0b8dd32e0602befde12a1e538eb01a`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/decks.svg) |
| Notes window | `assets/product-previews/notes.svg` | `5c79701e154937b185f642ea1c18d11b7730b890` | [`4f2cd74a5cbc36e35fdc4cd624a5dcbfb193293e`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/notes.svg) |
| Database window | `assets/product-previews/database.svg` | `1ebaf1a54b738499ea8dc39b43cad30fa537c02b` | [`52105007d9bbd7f9c74307738db67a343397aec9`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/database.svg) |
| Forms window | `assets/product-previews/forms.svg` | `e3dcd6d0eac03ddb1bc30f5a2d09c801c35d4ffa` | [`b8bab38883a2920d9fb502567143105c65de112d`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/forms.svg) |
| Lists window | `assets/product-previews/lists.svg` | `249de1281bec771474e01093ecdafab7fdf95326` | [`91d08eb9d06ef1b8e8263ec3de3a53362bc648dc`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/lists.svg) |
| Planner window | `assets/product-previews/planner.svg` | `5fa19f7943f05c0b675dd0f0b9c262f3b2995905` | [`0e5ddd4173c06c9c21a794467ace93ee3e0d4d12`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/planner.svg) |
| To Do window | `assets/product-previews/todo.svg` | `d581c01613aa5103634cd2b49096359dc9204843` | [`f273ed2df2a668ed6678f06d21c7f2415227ec70`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/todo.svg) |
| Workspace window | `assets/product-previews/workspace.svg` | `f28a19b73ee22fbc68ce4b974dd2110d3c48f6b5` | [`2033fc5b28630a34f18dea768e2fb46ffce3b602`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/product-previews/workspace.svg) |
| Pages banner | `assets/social-previews/pages.svg` | `4cd6e7a9860ba7b866de9e4366fbc978d5980b5b` | [`93ff885a7d0aca2b14a79a31dd6387acfe33145a`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/pages.svg) |
| Sheets banner | `assets/social-previews/sheets.svg` | `f504a974f08c6c778c577735ad42956fe89aafbe` | [`93bee927a35814426e6a23e762d4317ffd3be383`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/sheets.svg) |
| Decks banner | `assets/social-previews/decks.svg` | `1187126d46320ea7d730610f874a0287908d87bc` | [`0067a43ff091a2ca864a16d5234a90266d74ba14`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/decks.svg) |
| Notes banner | `assets/social-previews/notes.svg` | `146c295e9911d1f6ce51da013d425a0c6c301f16` | [`c4199aedb33f834ef2a8b2410e79428f1c9f2238`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/notes.svg) |
| Database banner | `assets/social-previews/database.svg` | `272b1c46857251bc300aceea774ce3de7eac7848` | [`fecd52b777349e80c5b569dfe444be5d2ee517e9`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/database.svg) |
| Forms banner | `assets/social-previews/forms.svg` | `119afe8cb648f2db4339d9837a5f053facc62a76` | [`6688920eeb87550cdcd391f011cd3194176c0c71`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/forms.svg) |
| Lists banner | `assets/social-previews/lists.svg` | `32728e09a1cb842a8055aea5eb4c7110065f4b7a` | [`86e5e5f656b27addfd346c3eff8dbc4efe764621`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/lists.svg) |
| Planner banner | `assets/social-previews/planner.svg` | `e1cde9e74f7ae769fbf743cc0ed5e9785a50f2a7` | [`d8e676258f86415667ad4cd6e769c51c9b0c4c68`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/planner.svg) |
| To Do banner | `assets/social-previews/todo.svg` | `1df3bd0c76ca626c1ed68cbd7726025517fab2f6` | [`cc0912c03753e05f06c8479ca9b38e913542825c`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/todo.svg) |
| Workspace banner | `assets/social-previews/workspace.svg` | `d041b897b288a896983306cc763d00ec894ba3f5` | [`5ea9af0fd8b69bd9fa723af6725c37ed5703cdf3`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/social-previews/workspace.svg) |
| Suite Home window | `assets/suite-previews/brightdesk-home.svg` | `3cd41dce0ba499ce77edf68e047ee3da80750d18` | [`e6fa9f057d9b9036fa6615760bdd2ca565f8a48c`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/assets/suite-previews/brightdesk-home.svg) |
| Suite map | `docs/media/brightdesk-suite-map.svg` | `dcd1b947d27b65f526c7265cc538da83cc4b9763` | [`e26de2f2e4c13a61cc73f502406801c6b534efc1`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/brightdesk-suite-map.svg) |
| Pages guide | `docs/media/guide-pages.svg` | `0cf1bf7d30ebe0bb60db9fcccbbeeff9ce09c776` | [`393eeaaac230cbba236703b48230d01ff56a703c`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-pages.svg) |
| Sheets guide | `docs/media/guide-sheets.svg` | `ec9b77edafdddf09845ebef1dfff87cb8f182560` | [`434709492beb61a4dc4d485979d644e50f678531`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-sheets.svg) |
| Decks guide | `docs/media/guide-decks.svg` | `c59439338aae1db049cdc6317aab4b2558091dad` | [`7b682046f50e30ac4da5915fc8153dd2650362b7`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-decks.svg) |
| Notes guide | `docs/media/guide-notes.svg` | `f0f49f0f7a8671c7dff57c7c9bee68aca6eab45f` | [`3cad50a0de574ba1d92da364e21df0db31d1160a`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-notes.svg) |
| Database guide | `docs/media/guide-database.svg` | `82f77bf5bcd0af2c182af11ddc796e62275f3a91` | [`7182688f06f09f5c4d86fd845249cce604297cf1`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-database.svg) |
| Forms guide | `docs/media/guide-forms.svg` | `4fd725ebb7b39d5e3ea5026e7544cefa927cfceb` | [`f4ace4a4acbb7da5bb25e26cd9aea960656b7255`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-forms.svg) |
| Lists guide | `docs/media/guide-lists.svg` | `65415f5fd78a87b30cb208d8d107b70657e14f32` | [`7770015fe6158f87ad8651bfacc3b2844d3b815d`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-lists.svg) |
| Planner guide | `docs/media/guide-planner.svg` | `668c861fe5fdea6ca5c546d3fec72e40440f409b` | [`17c8a8309acb3669d64313126bcfd9e237ecccbe`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-planner.svg) |
| To Do guide | `docs/media/guide-to-do.svg` | `22847881eb9850d6604345221e48f178bfedbdba` | [`7f92168ec96c7075cf14bd9f5f5d4290e7a254f3`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-to-do.svg) |
| Workspace guide | `docs/media/guide-workspace.svg` | `6a8280d7461cb32b9c198296c463b052122cfe15` | [`fe31371e5b4b553c08ee9e51d50e3bc607acded3`](https://github.com/conz20/Brightdesk-Assets/blob/894df0d/docs/media/guide-workspace.svg) |
