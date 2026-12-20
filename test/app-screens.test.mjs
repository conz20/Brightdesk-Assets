import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";

const slugs = ["pages", "sheets", "decks", "notes", "database", "forms", "lists", "planner", "todo", "workspace"];
const root = new URL("../", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8");

test("every app has its own light and dark picture, recorded by exact hash", async () => {
  const expected = slugs.flatMap(slug => [`${slug}-dark.png`, `${slug}-light.png`]).sort();
  assert.deepEqual((await readdir(new URL("assets/app-screens/", root))).sort(), expected);
  const record = await read("docs/app-screens.md");
  const hashes = new Set();
  for (const file of expected) {
    const hash = createHash("sha256").update(await readFile(new URL("assets/app-screens/" + file, root))).digest("hex");
    const row = record.split("\n").find(line => line.includes("`assets/app-screens/" + file + "`"));
    assert.ok(row?.includes(hash), file + " must match its recorded hash");
    hashes.add(hash);
  }
  assert.equal(hashes.size, expected.length, "no two pictures may be the same file");
});

test("the README shows every product window with links to its pictures and banner", async () => {
  const readme = await read("README.md");
  for (const slug of slugs) {
    assert.ok(readme.includes(`<img src="assets/product-previews/${slug}.svg"`), slug + " window must be visible");
    for (const path of [`assets/app-screens/${slug}-light.png`, `assets/app-screens/${slug}-dark.png`, `assets/social-previews/${slug}.svg`])
      assert.ok(readme.includes(`href="${path}"`), path + " must be linked");
  }
});

test("redrawn artwork matches its record, so an old copy cannot replace it unnoticed", async () => {
  const record = await read("docs/app-screens.md");
  const rows = [...record.matchAll(/^\| [^|]+ \| `([^`]+\.svg)` \| `([0-9a-f]{40})` \|/gm)];
  assert.equal(rows.length, 32);
  for (const [, path, sha] of rows) {
    const body = await readFile(new URL(path, root));
    const actual = createHash("sha1").update(`blob ${body.length}\0`).update(body).digest("hex");
    assert.equal(actual, sha, path + " must match its recorded fingerprint");
  }
});

test("banners, the Suite map and the guides use each product's own colour", async () => {
  const colours = ["4650d0", "12703f", "b24a00", "0b6480", "7433a8", "b13a33", "0a665e", "2b52c0", "2f6e1d", "5a55b8"];
  const map = (await read("docs/media/brightdesk-suite-map.svg")).toLowerCase();
  for (const [i, slug] of slugs.entries()) {
    const colour = "#" + colours[i];
    const guide = await read(`docs/media/guide-${slug === "todo" ? "to-do" : slug}.svg`);
    assert.ok(guide.toLowerCase().includes(`r="14" fill="${colour}"`), slug + " guide colour");
    assert.ok((await read(`assets/social-previews/${slug}.svg`)).toLowerCase().includes(colour), slug + " banner colour");
    assert.ok((await read(`assets/product-icons/${slug}.svg`)).toLowerCase().includes(colour), slug + " logo colour");
    assert.ok(map.includes(`stop-color="${colour}"`), slug + " logo on the Suite map");
  }
});

test("every window, banner and guide shows the current product icon", async () => {
  const shapes = text => [...text.matchAll(/ d="([^"]{30,})"/g)].map(match => match[1]);
  const map = await read("docs/media/brightdesk-suite-map.svg");
  for (const slug of slugs) {
    const icon = shapes(await read(`assets/product-icons/${slug}.svg`));
    assert.ok(icon.length > 0, slug + " icon must have shapes to compare");
    const files = [`assets/product-previews/${slug}.svg`, `assets/social-previews/${slug}.svg`, `docs/media/guide-${slug === "todo" ? "to-do" : slug}.svg`];
    for (const file of files) {
      const text = await read(file);
      for (const shape of icon) assert.ok(text.includes(shape), file + " must show the current icon");
    }
    for (const shape of icon) assert.ok(map.includes(shape), slug + " must have its current icon on the Suite map");
  }
});
