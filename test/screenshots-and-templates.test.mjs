import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";

const slugs = ["pages", "sheets", "decks", "notes", "database", "forms", "lists", "planner", "todo", "workspace"];
const steps = ["home", "templates", "preview", "new-work"];
const root = new URL("../", import.meta.url);
const read = path => readFile(new URL(path, root), "utf8");
const sha256 = async path => createHash("sha256").update(await readFile(new URL(path, root))).digest("hex");

async function filesUnder(path) {
  const entries = await readdir(new URL(path, root), { withFileTypes: true, recursive: true });
  return entries.filter(entry => entry.isFile()).map(entry => `${entry.parentPath ?? entry.path}/${entry.name}`)
    .map(full => full.slice(new URL(".", root).pathname.length)).sort();
}

function recorded(record, path) {
  return record.split("\n").find(line => line.includes("`" + path + "`"));
}

test("every product keeps its eight screenshots, light and dark, recorded by exact hash", async () => {
  const record = await read("docs/screenshots.md");
  const hashes = new Set();
  for (const slug of slugs) {
    const expected = steps.flatMap(step => [`${slug}-${step}-dark.png`, `${slug}-${step}-light.png`]).sort();
    assert.deepEqual((await readdir(new URL(`assets/screenshots/${slug}/`, root))).sort(), expected, slug);
    for (const file of expected) {
      const path = `assets/screenshots/${slug}/${file}`;
      const hash = await sha256(path);
      assert.ok(recorded(record, path)?.includes(hash), path + " must match its recorded hash");
      hashes.add(hash);
    }
  }
  assert.equal(hashes.size, slugs.length * 8, "no two screenshots may be the same file");
});

test("every template copy is recorded by exact hash, and every recorded file is still there", async () => {
  const record = await read("docs/templates.md");
  const files = await filesUnder("assets/templates/");
  for (const path of files) {
    assert.ok(recorded(record, path)?.includes(await sha256(path)), path + " must match its recorded hash");
  }
  const listed = [...record.matchAll(/^\| `(assets\/templates\/[^`]+)` \| `[0-9a-f]{64}` \|$/gm)].map(match => match[1]).sort();
  assert.deepEqual(listed, files, "the record and the folder must list the same files");
});

// Pages, Sheets and Decks have light template pictures only; the other seven also have dark ones.
const withDarkPictures = ["notes", "database", "forms", "lists", "planner", "todo", "workspace"];

test("every product's templates include its template list, the gallery and its pictures", async () => {
  const files = await filesUnder("assets/templates/");
  for (const slug of slugs) {
    const own = files.filter(path => path.startsWith(`assets/templates/${slug}/`));
    assert.ok(own.some(path => /\/src\/[a-z-]+-(templates|ready-pages)\.js$/.test(path)), slug + " template list");
    assert.ok(own.includes(`assets/templates/${slug}/src/frame/template-gallery.js`), slug + " gallery");
    const pictures = own.filter(path => path.includes("/src/template-pictures/"));
    assert.equal(pictures.some(path => path.endsWith("-dark.webp")), withDarkPictures.includes(slug), slug + " dark template pictures");
    assert.ok(pictures.some(path => !path.includes("-dark")), slug + " light template pictures");
  }
});

test("the README points to the screenshot and template records", async () => {
  const readme = await read("README.md");
  for (const path of ["docs/screenshots.md", "docs/templates.md"]) assert.ok(readme.includes(`(${path})`), path);
});
