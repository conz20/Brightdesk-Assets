import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const readText = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('asset tooling uses the current Brightdesk stable Node.js baseline', async () => {
  const [workflow, packageJsonText, instructions] = await Promise.all([
    readText('../.github/workflows/quality.yml'),
    readText('../package.json'),
    readText('../AGENTS.md')
  ]);
  const packageJson = JSON.parse(packageJsonText);

  assert.equal(packageJson.engines.node, '26.14.0');
  assert.match(workflow, /Set up Node\.js 26\.14\.0/);
  assert.match(workflow, /node-version:\s*26\.14\.0/);
  assert.match(workflow, /test "\$\(node --version\)" = "v26\.14\.0"/);

  for (const baseline of [
    'Node.js **26.14.0 LTS**',
    'Rust **1.100.1 stable**',
    'Electron **45.5.0 stable**',
    'electron-builder **26.18.1**'
  ]) {
    assert.ok(instructions.includes(baseline), `Missing stable toolchain baseline: ${baseline}`);
  }

  for (const obsolete of ['24.22.2', '1.99.1', '45.2.1', '26.18.0']) {
    assert.ok(!instructions.includes(obsolete), `Obsolete toolchain version remains: ${obsolete}`);
  }
});

test('the existing eight approved placeholder records remain protected', async () => {
  const manifest = JSON.parse(await readText('../assets/manifest.json'));
  const requiredIds = [
    'placeholder-image',
    'placeholder-document',
    'placeholder-spreadsheet',
    'placeholder-presentation',
    'placeholder-avatar',
    'placeholder-video',
    'placeholder-audio',
    'placeholder-file'
  ];
  const byId = new Map(manifest.assets.map((asset) => [asset.id, asset]));
  const approvedProducts = [
    'suite', 'pages', 'sheets', 'decks', 'notes', 'database',
    'forms', 'lists', 'planner', 'todo', 'workspace'
  ];

  for (const id of requiredIds) {
    const asset = byId.get(id);
    assert.ok(asset, `Approved placeholder record is missing: ${id}`);
    assert.equal(asset.rights.redistribution, 'approved', `${id} redistribution must remain approved`);
    assert.equal(asset.rights.bundleAllowed, true, `${id} local bundling approval must remain true`);
    assert.deepEqual(asset.products, approvedProducts, `${id} must retain its approved product scope`);
    assert.match(asset.sha256, /^[a-f0-9]{64}$/, `${id} must retain its SHA-256 record`);
    assert.ok(asset.rights.evidencePath, `${id} must retain its rights evidence`);
    assert.match(asset.rights.evidenceSha256, /^[a-f0-9]{64}$/, `${id} must retain its rights-evidence digest`);
  }
});
