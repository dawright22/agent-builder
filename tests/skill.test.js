const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const skill = read('SKILL.md');
const routes = read('references/routes-and-delivery.md');
const acceptance = read('references/acceptance.md');
const prose = `${skill} ${routes}`.replace(/\s+/g, ' ');

test('standalone skill contains its procedure, outputs and canonical support attribution', () => {
  for (const section of ['When to Use', 'Procedure', 'Outputs', 'Constraints', 'Attribution']) {
    assert.ok(skill.includes(`## ${section}`), `Missing section: ${section}`);
  }
  assert.match(skill, /^---\r?\nname: agent-builder\r?\n/);
  assert.match(skill, /source: https:\/\/github\.com\/dawright22\/agent-builder/);
  assert.match(skill, /https:\/\/github\.com\/dawright22\/agent-builder\/issues/);
});

test('all local documentation references and anchors resolve within this repository', () => {
  for (const file of ['README.md', 'SKILL.md', 'references/routes-and-delivery.md', 'references/acceptance.md']) {
    for (const [, target] of read(file).matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      if (/^https:\/\//.test(target)) continue;
      const [relative, anchor] = target.split('#');
      const resolved = path.resolve(root, path.dirname(file), relative || path.basename(file));
      assert.ok(resolved.startsWith(`${root}${path.sep}`), `Outside repository: ${target}`);
      assert.ok(fs.statSync(resolved).isFile(), `Missing file: ${target}`);
      if (anchor) {
        const headings = [...fs.readFileSync(resolved, 'utf8').matchAll(/^#+ (.+)$/gm)]
          .map(([, heading]) => heading.trim().toLowerCase().replace(/[^\w -]/g, '').replace(/ /g, '-'));
        assert.ok(headings.includes(anchor), `Missing anchor: ${target}`);
      }
    }
  }
});

test('skill dependencies and delivery targets remain distinct and explicitly approved', () => {
  for (const clause of [
    'If unavailable, block the dependent route',
    'not WIQD plugin conversion',
    'Do not run `wiqd plugin publish` for public listing',
    'This skill stops at the public submission hand-off',
    'Tenant-wide sharing requires explicit tenant-wide audience confirmation',
    'Any source or ZIP change invalidates its previous package-validation evidence',
    'Do not invoke `wiqd auth login` from an agent',
    'Do not deploy production Azure',
    'instructional community skill, not an executable access-control boundary',
  ]) {
    assert.ok(prose.includes(clause), `Missing boundary: ${clause}`);
  }
});

test('licence, provenance and validation limitations are preserved', () => {
  assert.match(read('LICENSE'), /Copyright \(c\) Microsoft Corporation/);
  assert.match(read('README.md'), /b533bcdac298b273937d73daa7b912a43c1fa28d/);
  assert.match(acceptance, /Structured rubber-duck review/);
  assert.match(acceptance, /remain unexecuted/);
  assert.match(acceptance, /historical/i);
});
