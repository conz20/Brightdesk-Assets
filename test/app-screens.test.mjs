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

test("the README shows the real apps before the older mock-ups", async () => {
  const readme = await read("README.md");
  const mockups = readme.indexOf("assets/product-previews/");
  for (const slug of slugs) {
    const screen = readme.indexOf(`<img src="assets/app-screens/${slug}-light.png"`);
    assert.ok(screen > -1 && screen < mockups, slug + " must appear before the mock-ups");
  }
  assert.match(readme, /older design mock-ups\. The apps no longer look like this/);
});
