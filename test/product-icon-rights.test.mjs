import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../assets/manifest.json", import.meta.url), "utf8"));
const rightsPath = "docs/rights/brightdesk-product-icons-and-lists-mark-rights.md";
const rights = await readFile(new URL("../" + rightsPath, import.meta.url), "utf8");
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

const productIcons = [
  "database", "decks", "forms", "lists", "notes",
  "pages", "planner", "sheets", "todo", "workspace",
];

test("records exactly eight placeholders plus the approved Lists mark and ten product icons", () => {
  assert.equal(manifest.assets.length, 19);
  const ids = new Set(manifest.assets.map((asset) => asset.id));
  for (const id of [
    "placeholder-image", "placeholder-document", "placeholder-spreadsheet",
    "placeholder-presentation", "placeholder-avatar", "placeholder-video",
    "placeholder-audio", "placeholder-file",
    "lists-brand-mark",
    ...productIcons.map((slug) => "product-icon-" + slug),
  ]) assert.ok(ids.has(id), "missing manifest asset " + id);
});

test("the Lists mark approval is restricted to the Lists product", () => {
  const asset = manifest.assets.find((entry) => entry.id === "lists-brand-mark");
  assert.ok(asset);
  assert.equal(asset.path, "assets/branding/brightdesk-mark.svg");
  assert.deepEqual(asset.products, ["lists"]);
  assert.equal(asset.kind, "brand");
  assert.equal(asset.classification, "artwork");
});

test("all ten product icon approvals are limited to Lists and Notes", () => {
  for (const slug of productIcons) {
    const asset = manifest.assets.find((entry) => entry.id === "product-icon-" + slug);
    assert.ok(asset, "missing " + slug);
    assert.equal(asset.path, "assets/product-icons/" + slug + ".svg");
    assert.deepEqual(asset.products, ["lists", "notes"]);
    assert.equal(asset.kind, "brand");
    assert.equal(asset.classification, "artwork");
  }
});

test("every approved mark/icon has owner approval, evidence and a stable source record", () => {
  const entries = manifest.assets.filter((entry) =>
    entry.id === "lists-brand-mark" || entry.id.startsWith("product-icon-")
  );
  assert.equal(entries.length, 11);
  for (const asset of entries) {
    assert.equal(asset.source.type, "original");
    assert.match(asset.source.creator, /Conz/);
    assert.match(asset.source.reference, /github\.com\/conz20\/Brightdesk-/);
    assert.match(asset.source.reference, /\/blob\/[a-f0-9]{40}\//);
    assert.equal(asset.rights.name, "Brightdesk project-owner rights and bundling approval (2026-11-30)");
    assert.equal(asset.rights.evidencePath, rightsPath);
    assert.equal(asset.rights.evidenceSha256, digest(Buffer.from(rights)));
    assert.equal(asset.rights.redistribution, "approved");
    assert.equal(asset.rights.bundleAllowed, true);
    assert.equal(asset.rights.attributionRequired, false);
    assert.equal(asset.sha256.length, 64);
  }
  assert.match(rights, /On 2026-11-30, the Brightdesk project owner confirmed/);
  assert.match(rights, /Lists and Brightdesk Notes customer desktop installers/);
  assert.match(rights, /does not approve the Lists mark for Brightdesk Notes/);
});

test("all 11 approved SVG files match their exact manifest SHA-256 values", async () => {
  const entries = manifest.assets.filter((entry) =>
    entry.id === "lists-brand-mark" || entry.id.startsWith("product-icon-")
  );
  for (const asset of entries) {
    const bytes = await readFile(new URL("../" + asset.path, import.meta.url));
    assert.equal(digest(bytes), asset.sha256, asset.path);
  }
});
