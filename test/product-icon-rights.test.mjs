import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url));
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const manifest = JSON.parse(await read("assets/manifest.json"));
const record = "docs/rights/product-icons-2026-12-21-rights.md";
const approved = manifest.assets.filter((asset) => asset.rights.evidencePath === record);

test("the ten product icons and the Suite icon are approved through one owner record", async () => {
  assert.equal(approved.length, 11);
  const evidence = await read(record);
  const text = evidence.toString("utf8");
  for (const asset of approved) {
    assert.equal(asset.kind, "brand");
    assert.equal(asset.rights.redistribution, "approved");
    assert.equal(asset.rights.bundleAllowed, true);
    assert.equal(asset.rights.evidenceSha256, digest(evidence));
    assert.equal(digest(await read(asset.path)), asset.sha256, asset.path + " must be the exact approved file");
    assert.ok(text.includes(asset.sha256), asset.path + " must be listed in the owner record");
  }
  assert.match(text, /covers only the exact files above/);
});
