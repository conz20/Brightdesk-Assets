import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const readText = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('asset tooling uses the security-fixed Brightdesk Node.js LTS baseline', async () => {
  const [workflow, packageJsonText, instructions, nodeVersion, nvmrc] = await Promise.all([
    readText('../.github/workflows/quality.yml'),
    readText('../package.json'),
    readText('../AGENTS.md'),
    readText('../.node-version'),
    readText('../.nvmrc')
  ]);
  const packageJson = JSON.parse(packageJsonText);

  assert.equal(packageJson.engines.node, '26.15.1');
  assert.equal(nodeVersion.trim(), '26.15.1');
  assert.equal(nvmrc.trim(), '26.15.1');
  assert.match(workflow, /Set up Node\\.js 26\\.15\\.1/);
  assert.match(workflow, /node-version:\\s*26\\.15\\.1/);
  assert.match(workflow, /test "\\$\\(node --version\\)" = "v26\\.15\\.1"/);
  assert.match(workflow, /actions\\/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # actions\\/setup-node v7\\.2\\.0/);
  assert.ok(instructions.includes('Node.js 26.15.1 LTS'));
  assert.ok(instructions.includes('JSON.parse()'));
  assert.ok(!instructions.includes('26.14.0'));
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
