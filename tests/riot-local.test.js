import test from 'node:test';
import assert from 'node:assert/strict';
import { consultarForja } from '../scripts/riot-local.mjs';

test('Rift consulta el servidor privado sin recibir la clave y conserva el formato clásico', async t => {
  t.mock.method(globalThis, 'fetch', (url, opciones) => {
    assert.equal(url.origin + url.pathname, 'http://127.0.0.1:4173/api/player');
    assert.equal(url.searchParams.get('accion'), 'perfil');
    assert.equal(url.searchParams.get('id'), 'Nombre#LAS');
    assert.equal(opciones.redirect, 'error');
    assert.equal(opciones.headers, undefined);
    return Response.json({ name: 'Nombre#LAS', coleccion: [], matches: [{ id: 'LA2_1', participantes: [] }] });
  });
  const r = await consultarForja(new URLSearchParams({ accion: 'clasico', id: 'Nombre#LAS' }));
  assert.deepEqual(await r.json(), { name: 'Nombre#LAS', matches: [{ id: 'LA2_1' }] });
});

test('El modo compartido respeta los límites de Riot y falla sin recurrir a producción', async t => {
  const simulado = t.mock.method(globalThis, 'fetch', () => Response.json({ error: 'Pausa' },
    { status: 429, headers: { 'Retry-After': '20' } }));
  const r = await consultarForja(new URLSearchParams());
  assert.equal(r.status, 429);
  assert.equal(r.headers.get('Retry-After'), '20');
  simulado.mock.mockImplementation(() => { throw new Error(); });
  assert.equal((await consultarForja(new URLSearchParams())).status, 503);
});
