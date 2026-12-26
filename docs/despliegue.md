# Publicación en dos plataformas

La configuración vigente se describe en [PUBLICACION.md](PUBLICACION.md). Cada push a main publica en Cloudflare y GitHub Pages después de las verificaciones.

## Worker de producción

GitHub Actions publica primero el Worker privado con los recursos estáticos y las rutas de Riot. Después conecta el proyecto de Pages mediante el enlace de servicio SITIO.

## Credenciales de GitHub Actions

En los secretos de Actions del repositorio deben existir:

- `CLOUDFLARE_API_TOKEN`: token vigente con permiso Account / Workers Scripts / Edit y Account / Cloudflare Pages / Edit, limitado a la cuenta que contiene el proyecto.
- `CLOUDFLARE_ACCOUNT_ID`: ID de esa misma cuenta (32 caracteres hexadecimales). No usar el ID de zona ni el nombre del proyecto.

No guardar valores en archivos. La sesión local de Wrangler y la conexión de Cloudflare en Codex no autentican GitHub Actions. La clave pública aprobada para Rift se configura en el Worker como `RIOT_PRODUCTION_API_KEY`. El servidor local usa `RIOT_API_KEY` para el desarrollo privado.

## Pruebas privadas con Forja del Invocador

Con Forja en `127.0.0.1:4173`, iniciar Rift con `RIOT_LOCAL_COMPARTIDO=1` y `PORT=4174` en el entorno de `pnpm run dev`. Rift consulta la API local de Forja y conserva el formato del perfil clásico. Solo Forja recibe la clave de desarrollo en memoria. Al renovar la clave de 24 horas, reiniciar únicamente el servidor local de Forja con el nuevo valor. El modo compartido es exclusivo del servidor de desarrollo.

## Error de autenticación 10000

El intento 2 de la ejecución `41054629898` del 30/10/2026 pasó las seis pruebas y el build, pero Cloudflare rechazó la consulta al proyecto con `Authentication error [code: 10000]`. Ambos secretos estaban presentes; eso no garantiza que sus valores sean válidos ni que tengan permisos suficientes.

Comprobar la cuenta del proyecto en Cloudflare y reemplazar el secreto `CLOUDFLARE_API_TOKEN` por un token vigente con el permiso indicado. Corregir también `CLOUDFLARE_ACCOUNT_ID` si pertenece a otra cuenta. No reutilizar una clave de Riot, una Global API Key ni un token de otro servicio como API token de Cloudflare.

Después de actualizar los secretos, reintentar el trabajo fallido en Actions. Para ejecutar cambios del workflow, primero deben publicarse en `main` y luego iniciarse una nueva ejecución; reintentar una ejecución anterior conserva su versión del workflow.

Comprobar el resultado en Actions y el despliegue en https://rift-sanctum.pages.dev/. Las credenciales corregidas se verificaron con la publicación exitosa del intento 3 de la ejecución 41054629898.

Referencia: https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/
