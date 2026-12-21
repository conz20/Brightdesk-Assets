import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const products = [
  { slug: "pages", repo: "Brightdesk-Pages", iconSha: "d48f29ead16bc5d9529577d6564d1e07ae14bdc1", previewSha: "7da0167e9f8ee1426f99cd969af83b5cadd0add3", socialSha: "c25ebcc120a10b0c123c28a3a45f4cb6f33ec0fd" },
  { slug: "sheets", repo: "Brightdesk-Sheets", iconSha: "9080e7740553d190c09d02fb7bec1f838859019b", previewSha: "c3fa3bdedb1e41f94b7f01d248a0d121951b222e", socialSha: "c6dc2e45706011ccd36cedfa2bd07eb8d5f98482" },
  { slug: "decks", repo: "Brightdesk-Decks", iconSha: "0b16c15d5da5d7761d448683edff752b732e1d90", previewSha: "50967f0b1e51674f160a032eba1d1a5d5bc22507", socialSha: "af2ebbda5c7c02449b21eedf78ffb0ebd9c67cce" },
  { slug: "notes", repo: "Brightdesk-Notes", iconSha: "985e731aecb0bd77b86a2a7b31b61d46c825c97d", previewSha: "a65da283ec423180356e9825e06a9b10bdf9498e", socialSha: "761ef4239740eda532c65e16a317125a799e8b07" },
  { slug: "database", repo: "Brightdesk-Database", iconSha: "76c1f4a982af16db0a73546039c93a5b40e85efb", previewSha: "9478bc1f280972cc949e1cda76da3dc6c17a6668", socialSha: "f940171a727f95149b844bfc7c56bef04db292c2" },
  { slug: "forms", repo: "Brightdesk-Forms", iconSha: "f4ed6f04bd842fa0e828ea3675ce9e19372f0a61", previewSha: "c0a1fc0f6650821ada6ebb06b07df15b16bef067", socialSha: "f815600ae65fd7c4bdf04809872bda5015082cb9" },
  { slug: "lists", repo: "Brightdesk-Lists", iconSha: "65516533d68c82b0bbad3316f2e05e484370623d", previewSha: "02c3bcdbffd1e1e3c9ba23a9f76397a20237d561", socialSha: "51d8b0cc459a6d3c21aeebbf575c57f7d39ae559" },
  { slug: "planner", repo: "Brightdesk-Planner", iconSha: "51d6a84f3b52064be34bc1bc265d3688e1e0201b", previewSha: "18e5fbd02295c2c748d832237e0011d7dcdff881", socialSha: "80ec642783cf019c01fcecb7272ba72cd50e0792" },
  { slug: "todo", repo: "Brightdesk-To-Do", iconSha: "843dc63b34cf568ad80f7eddb6b4d397a96b7d4c", previewSha: "7df69b86ecf1239d98119b7a9ac969d54121d11d", socialSha: "b0ac1873eb781317a595ff7f982cce0fbfa4567d" },
  { slug: "workspace", repo: "Brightdesk-Workspace", iconSha: "19cb815db61803244e05a956f1c05e9ccd4d9484", previewSha: "609f48cea9888ab3ddb330c5d67d8bbb0397acd7", socialSha: "6e7f865e10adf948bcc31e1a5867d23a1c58a526" },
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
  assert.ok(catalog.includes("bb22a303ca57a1da68f421e4281373c234fe4fbf"), "standalone product wordmark source blob must be documented");
});

test("all six Brightdesk identity assets remain distinct and source-traceable", async () => {
  const assets = [
    ["brightdesk-logo.svg", "2a79fb24c24d07d08cce24ee577cd086cb366bfc"],
    ["brightdesk-product-logo.svg", "bb22a303ca57a1da68f421e4281373c234fe4fbf"],
    ["brightdesk-mark.svg", "24c72ae085eed38fe4fdd8ffd36f7ac8b79286d5"],
    ["brightdesk-suite-mark.svg", "28ea9b7db5079b8ecdd920f41dcc368603bab6f0"],
    ["brightdesk-suite-secondary-mark.svg", "24c72ae085eed38fe4fdd8ffd36f7ac8b79286d5"],
    ["brightdesk-mark-todo-workspace.svg", "bf9a5f305c1b35cda2927082faf6feb9d3b8d06d"],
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


test("Suite Home window and Wiki social artwork are source-traceable", async () => {
  const suiteHome = await readFile(new URL("../assets/suite-previews/brightdesk-home.svg", import.meta.url), "utf8");
  const helpSocial = await readFile(new URL("../assets/social-previews/help-site.svg", import.meta.url), "utf8");
  const catalogue = await readFile(new URL("../docs/source-asset-catalog.md", import.meta.url), "utf8");
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  const gallery = await readFile(new URL("../ASSET-GALLERY.md", import.meta.url), "utf8");

  assertSelfContainedAccessibleSvg(suiteHome, "Brightdesk Suite Home window");
  assertSelfContainedAccessibleSvg(helpSocial, "Brightdesk Wiki social graphic");
  assert.ok(catalogue.includes("c6d66f9749a7744db166ade29c509595143a1061"), "Suite Home source blob must be recorded");
  assert.ok(catalogue.includes("d388fbb552f93829a53ee5df29cf934a433bd2f6"), "Wiki social source blob must be recorded");
  assert.ok(readme.includes("assets/suite-previews/brightdesk-home.svg"), "README must show the Suite Home");
  assert.ok(gallery.includes("assets/social-previews/help-site.svg"), "Gallery must show Wiki social artwork");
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
