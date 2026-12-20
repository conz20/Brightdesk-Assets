import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const products = [
  { slug: "pages", repo: "Brightdesk-Pages", iconSha: "d48f29ead16bc5d9529577d6564d1e07ae14bdc1", previewSha: "7059e0efe5b8d635d052715d311ccd0fcd6a4419", socialSha: "4cd6e7a9860ba7b866de9e4366fbc978d5980b5b" },
  { slug: "sheets", repo: "Brightdesk-Sheets", iconSha: "9080e7740553d190c09d02fb7bec1f838859019b", previewSha: "c76deb22abb06741e7bda64c4a57d617cd9fe2d2", socialSha: "f504a974f08c6c778c577735ad42956fe89aafbe" },
  { slug: "decks", repo: "Brightdesk-Decks", iconSha: "0b16c15d5da5d7761d448683edff752b732e1d90", previewSha: "9d622a5528c67d42009cd6401da4af90f20e9f5c", socialSha: "1187126d46320ea7d730610f874a0287908d87bc" },
  { slug: "notes", repo: "Brightdesk-Notes", iconSha: "985e731aecb0bd77b86a2a7b31b61d46c825c97d", previewSha: "5c79701e154937b185f642ea1c18d11b7730b890", socialSha: "146c295e9911d1f6ce51da013d425a0c6c301f16" },
  { slug: "database", repo: "Brightdesk-Database", iconSha: "76c1f4a982af16db0a73546039c93a5b40e85efb", previewSha: "1ebaf1a54b738499ea8dc39b43cad30fa537c02b", socialSha: "272b1c46857251bc300aceea774ce3de7eac7848" },
  { slug: "forms", repo: "Brightdesk-Forms", iconSha: "f4ed6f04bd842fa0e828ea3675ce9e19372f0a61", previewSha: "e3dcd6d0eac03ddb1bc30f5a2d09c801c35d4ffa", socialSha: "119afe8cb648f2db4339d9837a5f053facc62a76" },
  { slug: "lists", repo: "Brightdesk-Lists", iconSha: "65516533d68c82b0bbad3316f2e05e484370623d", previewSha: "249de1281bec771474e01093ecdafab7fdf95326", socialSha: "32728e09a1cb842a8055aea5eb4c7110065f4b7a" },
  { slug: "planner", repo: "Brightdesk-Planner", iconSha: "51d6a84f3b52064be34bc1bc265d3688e1e0201b", previewSha: "5fa19f7943f05c0b675dd0f0b9c262f3b2995905", socialSha: "e1cde9e74f7ae769fbf743cc0ed5e9785a50f2a7" },
  { slug: "todo", repo: "Brightdesk-To-Do", iconSha: "843dc63b34cf568ad80f7eddb6b4d397a96b7d4c", previewSha: "d581c01613aa5103634cd2b49096359dc9204843", socialSha: "1df3bd0c76ca626c1ed68cbd7726025517fab2f6" },
  { slug: "workspace", repo: "Brightdesk-Workspace", iconSha: "19cb815db61803244e05a956f1c05e9ccd4d9484", previewSha: "f28a19b73ee22fbc68ce4b974dd2110d3c48f6b5", socialSha: "d041b897b288a896983306cc763d00ec894ba3f5" },
];

function assertSelfContainedAccessibleSvg(source, filename) {
  assert.match(source, /<svg\b/, filename + " must contain an SVG root");
  assert.match(source, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, filename + " must declare SVG namespace");
  assert.match(source, /viewBox="[^"]+"/, filename + " must declare a viewBox");
  assert.match(source, /<(title|desc)\b|aria-label=/, filename + " must have accessible naming metadata");
  assert.doesNotMatch(source, /<(?:script|image|foreignObject)\b/i, filename + " must not embed scripts, raster image elements or foreign HTML");
  assert.doesNotMatch(source, /\b(?:href|xlink:href)\s*=|url\(\s*https?:/i, filename + " must not depend on external resources");
  assert.match(source, /<\/svg>\s*$/, filename + " must close its SVG root");
}

test("the shared library contains the actual ten product application icons", async () => {
  for (const product of products) {
    const source = await readFile(new URL("../assets/product-icons/" + product.slug + ".svg", import.meta.url), "utf8");
    assertSelfContainedAccessibleSvg(source, product.slug + " icon");
  }
});

test("the shared library contains ten product workspace previews and ten social banners", async () => {
  for (const product of products) {
    const preview = await readFile(new URL("../assets/product-previews/" + product.slug + ".svg", import.meta.url), "utf8");
    const social = await readFile(new URL("../assets/social-previews/" + product.slug + ".svg", import.meta.url), "utf8");
    assertSelfContainedAccessibleSvg(preview, product.slug + " workspace preview");
    assertSelfContainedAccessibleSvg(social, product.slug + " social banner");
  }
});

test("source catalog traces every mirrored product file to its original repository blob", async () => {
  const catalog = await readFile(new URL("../docs/source-asset-catalog.md", import.meta.url), "utf8");
  for (const product of products) {
    assert.ok(catalog.includes("conz20/" + product.repo), product.slug + " source repository must be documented");
    assert.ok(catalog.includes(product.iconSha), product.slug + " icon source blob must be documented");
    assert.ok(catalog.includes(product.previewSha), product.slug + " workspace preview source blob must be documented");
    assert.ok(catalog.includes(product.socialSha), product.slug + " social banner source blob must be documented");
  }
});

test("the Pages and Sheets standalone-product wordmark is mirrored separately from the Office Suite wordmark", async () => {
  const productLogo = await readFile(new URL("../assets/branding/brightdesk-product-logo.svg", import.meta.url), "utf8");
  const suiteLogo = await readFile(new URL("../assets/branding/brightdesk-logo.svg", import.meta.url), "utf8");
  const catalog = await readFile(new URL("../docs/source-asset-catalog.md", import.meta.url), "utf8");

  assertSelfContainedAccessibleSvg(productLogo, "standalone Pages/Sheets product wordmark");
  assert.notEqual(productLogo, suiteLogo, "standalone product lockup must remain distinct from the Office Suite wordmark");
  assert.ok(catalog.includes("assets/branding/brightdesk-product-logo.svg"), "standalone product wordmark path must be documented");
  assert.ok(catalog.includes("8a89d2c5d8b7997ebde3e38b293adec4521b1374"), "standalone product wordmark source blob must be documented");
});

test("all six Brightdesk identity assets remain distinct and source-traceable", async () => {
  const assets = [
    ["brightdesk-logo.svg", "912e04ca6b06c48269138e0831a7aa1b49175312"],
    ["brightdesk-product-logo.svg", "8a89d2c5d8b7997ebde3e38b293adec4521b1374"],
    ["brightdesk-mark.svg", "5a9f9bc0da0ad4888865e79de2a42f688f2a53d5"],
    ["brightdesk-suite-mark.svg", "28ea9b7db5079b8ecdd920f41dcc368603bab6f0"],
    ["brightdesk-suite-secondary-mark.svg", "77e44ebf54fdfae670952bec2a389a647bf58ce7"],
    ["brightdesk-mark-todo-workspace.svg", "3e84734f191fab9858541d53060211d4359aa107"],
  ];
  const catalogue = await readFile(new URL("../docs/source-asset-catalog.md", import.meta.url), "utf8");
  const contents = [];
  for (const [filename, sourceSha] of assets) {
    const svg = await readFile(new URL("../assets/branding/" + filename, import.meta.url), "utf8");
    assertSelfContainedAccessibleSvg(svg, filename);
    assert.ok(catalogue.includes(sourceSha), filename + " source blob must be documented");
    contents.push(svg);
  }

  assert.notEqual(contents[0], contents[1], "Office Suite and standalone Pages/Sheets wordmarks must remain distinct");
  assert.notEqual(contents[2], contents[5], "shared and To Do/Workspace marks must remain distinct");
  assert.notEqual(contents[3], contents[4], "Office Suite primary and secondary marks must remain distinct");
});


test("Suite Home window and Help social artwork are source-traceable", async () => {
  const suiteHome = await readFile(new URL("../assets/suite-previews/brightdesk-home.svg", import.meta.url), "utf8");
  const helpSocial = await readFile(new URL("../assets/social-previews/help-site.svg", import.meta.url), "utf8");
  const catalogue = await readFile(new URL("../docs/source-asset-catalog.md", import.meta.url), "utf8");
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  const gallery = await readFile(new URL("../ASSET-GALLERY.md", import.meta.url), "utf8");

  assertSelfContainedAccessibleSvg(suiteHome, "Brightdesk Suite Home window");
  assertSelfContainedAccessibleSvg(helpSocial, "Brightdesk Help social graphic");
  assert.ok(catalogue.includes("3cd41dce0ba499ce77edf68e047ee3da80750d18"), "Suite Home source blob must be recorded");
  assert.ok(catalogue.includes("9780eae62fe3e13cda09c0b47b774b0b1fda06aa"), "Help social source blob must be recorded");
  assert.ok(readme.includes("assets/suite-previews/brightdesk-home.svg"), "README must show the Suite Home");
  assert.ok(gallery.includes("assets/social-previews/help-site.svg"), "Gallery must show Help social artwork");
});

test("README points to the 71-file gallery and distinguishes artwork from verified screenshots", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  const gallery = await readFile(new URL("../ASSET-GALLERY.md", import.meta.url), "utf8");
  assert.match(readme, /\[Open the complete SVG asset gallery\]\(ASSET-GALLERY\.md\)/);
  assert.match(readme, /71 first-party SVGs/);
  assert.match(gallery, /71 first-party SVG files/);
  assert.match(gallery, /79 SVG files in total/);
  assert.match(gallery, /eight approved placeholder illustrations are listed separately/i);
  assert.match(gallery, /not verified screenshots/i);
  assert.match(gallery, /Source-mirrored asset catalog/);
});


test("the root README visibly presents each product window and icon", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");

  const productNames = {
    pages: "Pages",
    sheets: "Sheets",
    decks: "Decks",
    notes: "Notes",
    database: "Database",
    forms: "Forms",
    lists: "Lists",
    planner: "Planner",
    todo: "To Do",
    workspace: "Workspace",
  };

  for (const [slug, name] of Object.entries(productNames)) {
    const previewImage = new RegExp(
      `<img\\s+src="assets/product-previews/${slug}\\.svg"\\s+alt="Brightdesk ${name} window with sample content"`,
      "i",
    );
    const iconImage = new RegExp(
      `<img\\s+src="assets/product-icons/${slug}\\.svg"\\s+alt="Brightdesk ${name} logo"`,
      "i",
    );

    assert.match(readme, previewImage, name + " window must be visibly embedded");
    assert.match(readme, iconImage, name + " application icon must be visibly embedded");
    assert.ok(readme.includes(`href="assets/product-previews/${slug}.svg"`), name + " preview must link to its original SVG");
    assert.ok(readme.includes(`href="assets/product-icons/${slug}.svg"`), name + " icon must link to its original SVG");
  }
});
