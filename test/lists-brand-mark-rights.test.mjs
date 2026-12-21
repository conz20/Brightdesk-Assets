import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(
  new URL("../assets/manifest.json", import.meta.url),
  "utf8"
));
const mark = manifest.assets.find((asset) => asset.id === "lists-brand-mark");
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");

test("only the unchanged Brightdesk Lists mark is newly approved for product branding", async () => {
  assert.ok(mark, "the Lists brand mark is registered");
  assert.equal(mark.path, "assets/branding/brightdesk-mark.svg");
  assert.equal(mark.kind, "brand");
  assert.equal(mark.classification, "artwork");
  assert.deepEqual(mark.products, ["lists"]);
  assert.equal(mark.rights.redistribution, "approved");
  assert.equal(mark.rights.bundleAllowed, true);
  assert.equal(mark.rights.attributionRequired, false);
  assert.equal(mark.sha256, "09417e3c862b73487556d285c76d023f0821b566c9ab12f9c14b700fb7cb0689");
  assert.equal(
    mark.source.reference,
    "https://github.com/conz20/Brightdesk-Lists/blob/f49e439ab1b422690ea3967d5ff1a9977a272cde/assets/branding/mark.svg"
  );
});

test("the Lists mark file and its exact-scope rights record match the manifest digests", async () => {
  const assetBytes = await readFile(new URL("../assets/branding/brightdesk-mark.svg", import.meta.url));
  const rightsBytes = await readFile(new URL("../docs/rights/lists-brand-mark-rights.md", import.meta.url));
  assert.equal(digest(assetBytes), mark.sha256);
  assert.equal(digest(rightsBytes), mark.rights.evidenceSha256);
  const rightsText = rightsBytes.toString("utf8");
  assert.match(rightsText, /Brightdesk Lists customer desktop installers only/);
  assert.match(rightsText, /Current Brightdesk-Lists `main` Git blob/);
  assert.match(rightsText, /does not extend to Brightdesk Notes, other products, the Brightdesk Suite, any product icon/);
});

test("the approved manifest retains eight placeholders and approves product icons only through their own record", () => {
  assert.equal(manifest.assets.filter((asset) => asset.id.startsWith("placeholder-")).length, 8);
  assert.equal(manifest.assets.length, 120);
  const icons = manifest.assets.filter((asset) => asset.path.startsWith("assets/product-icons/"));
  assert.equal(icons.length, 10);
  for (const icon of icons) assert.equal(icon.rights.evidencePath, "docs/rights/product-icons-2026-12-21-rights.md");
});
