// A renamed crest keeps its old id working: after the build, each old id is a file beside the new one, so that
// `@johnmorrisdotca/kamon-crests/crests/<old>`, `/steps/<old>` and `/svg/<old>.svg` are the crest's own.
import { copyFileSync, writeFileSync } from "node:fs";

/** Writes, under `dist`, the old id's module, steps module, types and SVG file for each entry of `renamed` (old id to new id). */
export function writeRenamedFiles(renamed, dist = "dist") {
  for (const [old, now] of Object.entries(renamed)) {
    for (const [folder, names] of [["crests", "default, svg"], ["steps", "default, construction, description"]]) {
      const line = `export { ${names} } from "./${now}.js";\n`;
      writeFileSync(`${dist}/${folder}/${old}.js`, line);
      writeFileSync(`${dist}/${folder}/${old}.d.ts`, line);
    }
    copyFileSync(`${dist}/svg/${now}.svg`, `${dist}/svg/${old}.svg`);
  }
}
