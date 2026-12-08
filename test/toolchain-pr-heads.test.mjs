import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const workflow = fs.readFileSync(
  new URL('../.github/workflows/brightdesk-toolchain-pr-heads.yml', import.meta.url),
  'utf8'
);

const expected = [
  ['Brightdesk-suite', 'eecaad3f4d1bd67dfb258e1fc02266f7eaff3f36'],
  ['Brightdesk-Pages', 'a87c03f3d2168cb8b05550a0524b8c6195cdc734'],
  ['Brightdesk-Sheets', 'ccd7dd6f4ea60b05673aa45dc50dc62198048e26'],
  ['Brightdesk-Decks', '31513f65acc58b9de8a956b58756e945b58af189'],
  ['Brightdesk-Database', '62d6f371b04cd60f7fdba4668251f7812b8cb648'],
  ['Brightdesk-Forms', '0a435b04fbd90438e308b0f6625ca4e11af34e7b'],
  ['Brightdesk-Lists', 'cc32f2b37d8930361e8d99de4933695835af52da'],
  ['Brightdesk-Notes', '5714853bda4de1d7dda3c2956c71a171659116c7'],
  ['Brightdesk-Planner', 'ee85fa7fd521c65fe34e595d941a7b67d4a138c4'],
  ['Brightdesk-To-Do', '006236a879e159635d5402d5bb5c300777941b50'],
  ['Brightdesk-Workspace', '1a38fb03245d07579cadca7e677bfb33d2d525c7']
];

test('pins every suite and product toolchain validation job to its current exact PR head', () => {
  const actual = [...workflow.matchAll(/^\s+- repo: ([^\r\n]+)\r?\n\s+sha: ([a-f0-9]{40})$/gm)]
    .map((match) => [match[1].trim(), match[2]]);
  assert.deepEqual(actual, expected);
});
