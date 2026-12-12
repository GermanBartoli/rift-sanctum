import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';

test('la compilación descarta los archivos que ya no están en public', async t => {
  const temporal = await realpath(tmpdir());
  const raiz = await mkdtemp(join(temporal, 'rift-build-'));
  t.after(async () => {
    assert.equal(dirname(await realpath(raiz)), temporal);
    await rm(raiz, { recursive: true, force: true });
  });
  const script = join(raiz, 'scripts', 'build.mjs');
  const carpeta = join(raiz, 'public', 'data');
  await mkdir(dirname(script));
  await mkdir(carpeta, { recursive: true });
  await copyFile(new URL('../scripts/build.mjs', import.meta.url), script);
  const catalogo = JSON.stringify({ backgrounds: [1], icons: [2], frames: [3] });
  await writeFile(join(carpeta, 'catalog.json'), catalogo);
  const compilar = () => execFileSync(process.execPath, [script], { cwd: raiz });
  await writeFile(join(raiz, 'public', 'anterior.txt'), 'Versión anterior');
  compilar();
  assert.equal(await readFile(join(raiz, 'dist', 'anterior.txt'), 'utf8'), 'Versión anterior');
  await rm(join(raiz, 'public', 'anterior.txt'));
  compilar();
  assert.deepEqual(await readdir(join(raiz, 'dist')), ['data']);
  assert.equal(await readFile(join(raiz, 'dist', 'data', 'catalog.json'), 'utf8'), catalogo);
});
