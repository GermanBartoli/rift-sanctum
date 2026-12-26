import { perfilClasico } from '../servidor/riot.js';

// Solo para pruebas privadas. El destino fijo evita reenviar consultas a otros servidores.
export async function consultarForja(parametros) {
  const consulta = new URL('http://127.0.0.1:4173/api/player');
  consulta.search = parametros.toString();
  const clasico = consulta.searchParams.get('accion') === 'clasico';
  if (clasico) consulta.searchParams.set('accion', 'perfil');
  const headers = { 'Cache-Control': 'no-store' };
  try {
    const respuesta = await fetch(consulta, { redirect: 'error', signal: AbortSignal.timeout(45000) });
    const datos = await respuesta.json();
    if (respuesta.headers.has('Retry-After')) headers['Retry-After'] = respuesta.headers.get('Retry-After');
    return Response.json(clasico && respuesta.ok ? perfilClasico(datos) : datos, {
      status: respuesta.status, headers,
    });
  } catch {
    return Response.json({ error: 'No se pudo consultar el servidor local de Forja.' }, { status: 503, headers });
  }
}
