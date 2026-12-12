import { cp, readFile, realpath, rm } from "node:fs/promises";
import { join, resolve } from "node:path";

const raiz = await realpath(resolve(import.meta.dirname, ".."));
const origen = join(raiz, "public");
const destino = join(raiz, "dist");
const catalog = JSON.parse(await readFile(join(origen, "data", "catalog.json"), "utf8"));
for (const key of ["backgrounds", "icons", "frames"]) {
  if (!Array.isArray(catalog[key]) || !catalog[key].length)
    throw new Error(`Catálogo vacío: ${key}`);
}

// Limpiar únicamente la salida de este proyecto después de validar el catálogo.
try {
  if (await realpath(destino) !== destino)
    throw new Error("La carpeta dist debe estar dentro del proyecto y no ser un enlace.");
  await rm(destino, { recursive: true });
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
await cp(origen, destino, { recursive: true });
console.log(
  `Sitio generado: ${catalog.backgrounds.length} fondos, ${catalog.icons.length} íconos y ${catalog.frames.length} marcos.`,
);
