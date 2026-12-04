import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
const generator = fileURLToPath(new URL('../scripts/generate-works-index.mjs', import.meta.url));
test('publication index matches copied works, including nested and missing entry points', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'works-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const put = (p, data) => {
    const target = path.join(root, 'works', p);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, data);
  };
  fs.mkdirSync(path.join(root, 'works'));
  const run = () => {
    const result = spawnSync(process.execPath, [generator], { cwd: root, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(fs.readFileSync(path.join(root, 'dist/works-index.json'), 'utf8'));
  };
  assert.deepEqual(run(), { years: {} });
  put('2026/001/index.html', '<script src="main.js"></script>');
  put('2026/001/main.js', 'document.body.textContent = "OK";');
  put('2026/001/nested/index.html', 'not selected');
  put('2026/002/site/index.html', 'nested');
  put('2025/003/readme.txt', 'no entry');
  assert.deepEqual(run(), { years: {
    2025: [{ studentId: '003', workPath: null }],
    2026: [{ studentId: '001', workPath: '2026/001/index.html' },
           { studentId: '002', workPath: '2026/002/site/index.html' }],
  } });
  assert.equal(fs.readFileSync(path.join(root, 'dist/2026/001/main.js'), 'utf8'), 'document.body.textContent = "OK";');
  assert.ok(fs.existsSync(path.join(root, 'dist/2026/002/site/index.html')));
  assert.ok(fs.existsSync(path.join(root, 'dist/.nojekyll')));
});
