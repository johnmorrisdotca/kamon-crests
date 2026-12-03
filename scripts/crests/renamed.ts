// Crests renamed after they were released: the old id, then the id it became. An id is never removed, so each old id stays here and keeps
// working: it loads the same crest, `manifest()` finds it, and `crests/<old>`, `steps/<old>` and `svg/<old>.svg` are the new crest's files.
// `aliases` on a crest are search words and are a different thing. Written to src/data/renamed.data.ts by `pnpm data`.
export const RENAMED: Record<string, string> = {};
