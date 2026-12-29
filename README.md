<p align="center"><img src="public/favicon.svg" alt="Rift Sanctum" width="104" /></p>

<h1 align="center">Rift Sanctum</h1>

<p align="center"><strong>Un santuario de League of Legends para explorar perfiles por región y personalizar su presentación.</strong></p>

<p align="center">
  <a href="https://github.com/GermanBartoli/rift-sanctum/releases"><img src="https://img.shields.io/github/v/release/GermanBartoli/rift-sanctum?label=versi%C3%B3n&amp;style=flat-square&amp;color=56418c" alt="Última versión publicada" /></a>
  <img src="https://img.shields.io/badge/Tecnolog%C3%ADa-HTML%20%2B%20JavaScript-56418c?style=flat-square" alt="Tecnología · HTML + JavaScript" />
  <img src="https://img.shields.io/badge/Proyecto-League%20of%20Legends-56418c?style=flat-square" alt="Proyecto · League of Legends" />
  <img src="https://img.shields.io/badge/Funci%C3%B3n-Perfiles%20regionales-56418c?style=flat-square" alt="Función · Perfiles regionales" />
  <img src="https://img.shields.io/badge/Funci%C3%B3n-Partidas%20en%20vivo-56418c?style=flat-square" alt="Función · Partidas en vivo" />
  <a href="https://github.com/GermanBartoli/rift-sanctum"><img src="https://img.shields.io/badge/GitHub-GermanBartoli-181717?logo=github" alt="Repositorio" /></a>
  <a href="https://github.com/GermanBartoli/rift-sanctum/actions/workflows/cloudflare.yml"><img src="https://github.com/GermanBartoli/rift-sanctum/actions/workflows/cloudflare.yml/badge.svg" alt="Verificaciones" /></a>
</p>

<p align="center">
  <a href="https://rift-sanctum.pages.dev/">Abrir en Cloudflare</a> ·
  <a href="https://germanbartoli.github.io/rift-sanctum/">Abrir en GitHub Pages</a> ·
  <a href="#primeros-pasos">Empezar</a> ·
  <a href="#mapa-del-repositorio">Mapa del repositorio</a> ·
  <a href="#autoría-de-esta-documentación">Autoría</a>
</p>

![Vista del proyecto: Rift Sanctum](docs/images/vista-actual.jpg)

*Captura de la página publicada, tomada el 9 de noviembre de 2026. Conservada sin redimensionar ni recomprimir.*

[Políticas de Riot aplicadas al proyecto](docs/POLITICAS_RIOT.md)

## Primeros pasos

1. Abrí **Mi santuario** para ver el perfil original de referencia.
2. En **Tu santuario**, ingresá un Riot ID completo como `KillerBiss#2013` y pulsá Buscar.
3. Explorá los emblemas de rango y maestría y abrí Personalizar perfil. Los cambios de apariencia se guardan en este navegador y no modifican la cuenta de Riot.

## Referencia y detalles

**Tu identidad. Tu legado. Tu lugar en la Grieta.**

[Abrir Rift Sanctum](https://rift-sanctum.pages.dev/) · [Repositorio público](https://github.com/GermanBartoli/rift-sanctum)

Un santuario personal de League of Legends: el perfil de **KillerBiss**, sus logros y una colección para personalizar su apariencia. Construido con HTML, CSS y JavaScript, con animaciones nativas y sin dependencias de ejecución.

## Qué podés hacer

- Explorar el perfil original, de nivel 414, con el fondo **Miss Fortune T1 MVP** y su ícono firmado.
- Pasar el mouse por el rango para consultar las colas competitivas, victorias, PL y rango anterior. También admite clic, teclado y pantallas táctiles.
- Abrir las maestrías de Jarvan IV, Miss Fortune y Thresh y los eternos destacados.
- Cambiar el fondo, el ícono y el marco con búsqueda, filtros por campeón, paginación y vista previa.
- Guardar la apariencia en el navegador, cancelar una selección o restaurar el perfil original.

**Tu santuario** utiliza el catálogo oficial de Data Dragon para fondos, íconos, campeones, runas y objetos, más las ilustraciones locales disponibles. El catálogo histórico de la vista original se conserva por separado.

## Colección disponible

| Recursos                        | Cantidad en el catálogo inicial |
| ------------------------------- | ------------------------------: |
| Fondos de campeones y aspectos  |                           2.178 |
| Íconos con imagen disponible    |                           5.116 |
| Marcos de clasificación y nivel |                              31 |

La colección histórica de **Mi santuario** utiliza los recursos públicos de [CommunityDragon](https://communitydragon.org/documentation/assets), con nombres en español cuando están disponibles. Incluye los fondos con `splashPath`, las variantes publicadas en `questSkinInfo`, los íconos con imagen y los marcos de rango/nivel disponibles en las rutas utilizadas. No es una garantía de cobertura de recursos inéditos o exclusivos que la fuente no publique. Hay 86 entradas de íconos sin imagen en la fuente que no se ofrecen en el selector. Los chromas que no tienen ilustración propia no generan un fondo distinto.

Los recursos del perfil original se incluyen localmente. El resto de la colección se carga bajo demanda desde CommunityDragon. Si una miniatura falla, se muestra un marcador alternativo. Las fuentes tipográficas usan Google Fonts con alternativas locales.

## Ejecutar en tu computadora

`pnpm test` usa [Bun 1.5.0](https://bun.com/docs/installation) con aislamiento por archivo. Para ejecutar las mismas pruebas con Node.js, usá `pnpm run test:node`.

- `pnpm run lint` revisa el código y falla si hay errores o advertencias.
- `pnpm run fmt:check` revisa sin escribir los archivos JavaScript y TypeScript nuevos o modificados respecto de `HEAD`.
- `pnpm run fmt` aplica el formato a esos archivos completos con finales CRLF. Revisá el diff antes de agregarlos al commit.
- `pnpm run cobertura` ejecuta las pruebas y exige un 100 % de cobertura de líneas y funciones en los módulos medidos por Bun. Los archivos que las pruebas no cargan quedan fuera de ese porcentaje. Guarda el informe local en `coverage/lcov.info`.
- `pnpm run verificar` ejecuta en paralelo el análisis y las pruebas con cobertura.

En una copia nueva sin otros hooks, ejecutá `git config --local core.hooksPath .githooks` una vez. Antes de cada commit, Git revisa el código y el formato de los archivos preparados sin modificarlos. Si ya tenés hooks, integrá `.githooks/pre-commit` en el flujo existente.

GitHub Actions comprueba el formato de los archivos del envío o de la solicitud de cambios. En ejecuciones sin una referencia anterior, revisa el último commit.

Requiere **Node.js 22 o superior**. No hace falta instalar paquetes para ejecutar el proyecto.

```bash
pnpm run dev
```

Abrí `http://127.0.0.1:4173`. Para verificar y generar la versión publicable:

```bash
pnpm test
pnpm run build
```

El sitio terminado queda en `dist/`.

## Estructura

```text
public/
  index.html          Perfil, paneles y personalizador accesible
  styles.css          Diseño adaptable, animaciones y encuadre de recursos
  app.js              Interacciones, filtros y guardado local
  profile.js          Datos del perfil y funciones puras de validación
  data/catalog.json   Catálogo generado de recursos
  assets/             Arte original del juego para el perfil inicial
  favicon.svg         Identidad visual de Rift Sanctum
  _headers            Cabeceras para los archivos estáticos
scripts/
  catalog.mjs         Actualiza el catálogo desde CommunityDragon
  build.mjs           Valida y prepara la publicación
  serve.mjs           Servidor local de desarrollo
tests/
  profile.test.js     Búsqueda, validación y valores de referencia
docs/
  arquitectura.md     Decisiones y próximos pasos
  verificaciones.md  Registro de las pruebas realizadas
```

## Actualizar el catálogo

```bash
pnpm run catalog
pnpm test
pnpm run build
```

El proceso necesita Internet y descarga recursos públicos, sin claves de Riot. La compilación habitual usa el catálogo versionado y no depende de descargarlo de nuevo. Revisá los cambios del JSON y los recursos antes de publicarlos.

## Alcance de esta versión

Los rangos, maestrías, honor y nivel de **Mi santuario** son una transcripción de las capturas del 29 de octubre de 2026; **no se sincronizan en tiempo real**. La personalización afecta la apariencia de este sitio y se guarda por navegador: no modifica el cliente de League of Legends ni la cuenta de Riot, y no se comparte todavía con otros visitantes.

La solapa **Tu santuario** busca un Riot ID de LAS mediante `functions/api/player.js`. En producción utiliza `RIOT_PRODUCTION_API_KEY`, exclusiva de Rift. Mientras la solicitud esté en revisión se puede recorrer el perfil de ejemplo. Las sugerencias corresponden a las últimas cuentas consultadas en este navegador: Riot no ofrece búsqueda global por coincidencias parciales. El historial clásico muestra hasta cinco partidas públicas. El ejemplo interactivo que aparece debajo permite probar la versión ampliada por página, con filtros de cola y período, detalle por equipo, compras, cronología y rendimiento. El perfil incluye todas las maestrías, desafíos y observaciones de progreso guardadas en este navegador. Honor, trofeos y estandartes no están disponibles en la API: se pueden completar manualmente desde el personalizador, sin presentarlos como datos verificados por Riot. Mi Santuario conserva sus datos de referencia y su personalización local.

## Publicación

Los pushes a `main` ejecutan pruebas, build y publicación en **Cloudflare Workers** mediante GitHub Actions. Requiere configurar secretos: ver [publicación automática](docs/despliegue.md).

## Autoría y recursos

Creado por **German Bartoli**, con **Codex** como colaborador de desarrollo. Los commits realizados con Codex incluyen `Co-authored-by: Codex <noreply@openai.com>`.

Rift Sanctum es un proyecto de fans independiente y no está afiliado ni respaldado por Riot Games. League of Legends, los personajes, las ilustraciones, los íconos y los emblemas pertenecen a Riot Games y conservan sus derechos originales. La publicación de este repositorio no concede derechos sobre esos recursos.

## Cambios de personalización

Honor, trofeos y estandartes se eligen desde el personalizador y se guardan junto con el fondo, icono y marco. Los marcos locales están recortados a su área visible. El inicio ocupa al menos la altura disponible de la ventana.

La publicación se ejecuta desde GitHub Actions después de verificar el sitio.

## Perfiles consultados y personalización actual

Tu santuario reúne la guía de búsqueda, el perfil consultado y sus últimas partidas. Los emblemas de clasificatoria y maestría permiten explorar detalles. La apariencia se guarda por jugador en este navegador; cambiar fondo, ícono o marco no modifica Riot. Si parte del historial falla, el perfil y las partidas recuperadas se conservan y se informa la advertencia.


## Mapa del repositorio

- [package.json](<package.json>)
- [public/index.html](<public/index.html>)
- [docs/PUBLICACION.md](<docs/PUBLICACION.md>)
- [docs/arquitectura.md](<docs/arquitectura.md>)
- [docs/despliegue.md](<docs/despliegue.md>)

## Autoría de esta documentación

Repositorio mantenido por [Germán Bartoli](https://github.com/GermanBartoli). Guía revisada y actualizada con **Codex**, coautor de esta actualización documental. Los autores, colaboradores, licencias y recursos de terceros conservan sus créditos originales.

Los commits de esta revisión incluyen `Co-authored-by: Codex <noreply@openai.com>`; esta atribución no modifica la autoría del historial anterior.

<!-- firma-german-bartoli -->
<p align="center">
  <a href="https://germanbartoli.pages.dev/">
    <img src="docs/autor/german-bartoli.webp" alt="German Bartoli — Developer" width="96" height="96" /><br />
    Hecho por Germán Bartoli · Ver portfolio
  </a>
</p>

## Guías y comunidad

[Guía de uso](GUIA_DE_USO.md) · [Preguntas frecuentes](PREGUNTAS_FRECUENTES.md) · [Cómo colaborar](CONTRIBUTING.md) · [Código de conducta](CODE_OF_CONDUCT.md)

## Publicación en Cloudflare

GitHub Actions publica el sitio en Workers con Static Assets. Pages conserva la dirección https://rift-sanctum.pages.dev/ y reenvía el HTML y la API al Worker privado mediante un enlace de servicio. El paso de preparación copia los recursos públicos sin modificarlos y excluye esas rutas de la función de Pages para ahorrar cuota. No hay redirección ni un segundo dominio público.
