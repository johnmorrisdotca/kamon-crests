import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

import { staticSvg } from "../src/render.ts";
import { hashOf } from "./revisions.mjs";

const atTag = (version, file) => spawnSync("git", ["show", `v${version}:src/${file}.ts`], { encoding: "utf8" }).stdout ?? "";

// Keep only released drawings whose finished SVG agrees with the revision ledger.
export function shortlistArchive(history, directory) {
  const archive = {};
  // Without this, a git that refuses the folder gives an empty archive and no error.
  const git = spawnSync("git", ["rev-parse", "--git-dir"], { encoding: "utf8" });
  if (git.status !== 0) throw new Error(`git cannot read the older drawings: ${git.stderr || git.error}`);
  mkdirSync(directory, { recursive: true });
  for (const [id, { history: revisions }] of Object.entries(history)) {
    for (const { revision, version, hash } of revisions.slice(0, -1)) {
      const info = { version, local: false };
      archive[id] ??= {};
      archive[id][revision] = info;
      const source = atTag(version, `steps/${id}`);
      const shapes = /^const shapes: Shape\[\] = (\[.*\]);$/m.exec(source)?.[1];
      const construction = /^const construction: Construction = (\{".*\});$/m.exec(source)?.[1];
      const description = /^const description: \{ en: string; ja: string \} = (\{.*\});$/m.exec(source)?.[1];
      const paths = shapes === undefined ? JSON.parse(construction ?? '{"shapes":[]}').shapes : JSON.parse(shapes);
      if (paths.length === 0 || hashOf(staticSvg({ guides: [], shapes: paths })) !== hash) continue;
      const text = description === undefined ? { en: `Drawing revision ${revision}.`, ja: `図の改訂番号 ${revision}。` } : JSON.parse(description);
      writeFileSync(`${directory}/${id}-r${revision}.json`, JSON.stringify({ revision, shapes: paths, description: text }));
      info.local = true;
    }
  }

  return archive;
}
