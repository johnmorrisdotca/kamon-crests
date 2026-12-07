import { writeFileSync } from "node:fs";

import type { CrestRecord } from "../src/manifest.types.ts";
import { REASONS } from "../src/similar-reasons.ts";
import type { CrestPartUsage } from "./parts-library.ts";
import { describeShape, shapeScore } from "./similar-shape.ts";

const LIMIT = 24;
const MODES = ["all", "shape", "motif", "frame", "arrangement"] as const;
type Mode = (typeof MODES)[number];
type Reason = (typeof REASONS)[number]["id"];
const reasonCode = new Map(REASONS.map(({ id }, index) => [id, index]));
const namedArrangements = [
  [/三つ盛/, "mitsumori"],
  [/輪違/, "linked-rings"],
  [/割り|割$/, "split"],
  [/向かい|向い/, "facing"],
  [/抱き|抱合/, "embracing"],
] as const;

const featuresOf = (record: CrestRecord, svg: string, constructionParts?: ReadonlySet<string>) => {
  const { motifs, name, stats } = record;
  const main = motifs[0];
  const named = namedArrangements.find(([pattern]) => pattern.test(name.ja))?.[1] ?? (main.motif === "tomoe" && main.turn !== undefined ? "swirl" : undefined);
  const disc = /^石持/.test(name.ja);
  const tone = /地抜|白抜/.test(name.ja) ? "cut-out" : /陰陽/.test(name.ja) ? "mixed"
    : /中陰/.test(name.ja) ? "part-outline" : /陰/.test(name.ja) ? "outline" : disc && record.id !== "kokumochi" ? "cut-out" : "solid";

  return {
    record,
    motif: main.motif,
    parts: [...new Set(motifs.map(({ motif }) => motif))],
    constructionParts,
    frame: disc ? "disc" : record.frame,
    count: main.count,
    arrangement: main.arrangement,
    named,
    tone,
    symmetry: stats.symmetry,
    shape: describeShape(svg),
  };
};

type Features = ReturnType<typeof featuresOf>;

// A book crest named for a frame and another crest (丸に左三つ巴, 木瓜に梅鉢) is that crest framed, and comes next after a frame variant.
const framedBy = (outer: CrestRecord, inner: CrestRecord): boolean =>
  outer.frame !== inner.frame && outer.name.ja.endsWith(`に${inner.name.ja}`) && outer.name.ja.length - inner.name.ja.length <= 4;

const matches = (a: Features, b: Features) => {
  const twin = (a.record.variantKind === "frame" && a.record.base === b.record.id) || (b.record.variantKind === "frame" && b.record.base === a.record.id);
  const framed = framedBy(a.record, b.record) || framedBy(b.record, a.record);
  const family = a.record.family === b.record.family;
  const primary = a.motif === b.motif;
  const shared = a.parts.filter((part) => b.parts.includes(part)).length;
  let parts = shared / (a.parts.length + b.parts.length - shared);
  let sharedConstruction = 0;
  if (a.constructionParts !== undefined && b.constructionParts !== undefined) {
    for (const part of a.constructionParts) if (b.constructionParts.has(part)) sharedConstruction += 1;
    parts = 0.75 * parts + 0.25 * sharedConstruction / (a.constructionParts.size + b.constructionParts.size - sharedConstruction);
  }
  const motif = 0.55 * Number(family) + 0.30 * Number(primary) + 0.15 * parts;
  const frame = a.frame === b.frame ? 1 : a.frame.startsWith("ring-") && b.frame.startsWith("ring-") ? 0.6 : 0;
  const placement = Number(a.arrangement === b.arrangement);
  const named = a.named !== undefined && a.named === b.named;
  const arrangement = a.named === undefined && b.named === undefined ? placement : 0.35 * placement + 0.65 * Number(named);
  return { twin, framed, family, primary, shared, sharedConstruction, motif, frame, arrangement };
};

const scoresOf = (a: Features, b: Features): readonly number[] => {
  const { twin, framed, motif, frame, arrangement } = matches(a, b);
  const shape = shapeScore(a.shape, b.shape);
  const count = Math.min(a.count, b.count) / Math.max(a.count, b.count);
  const symmetry = 0.5 * Number(a.symmetry.turns === b.symmetry.turns) + 0.5 * Number(a.symmetry.mirror === b.symmetry.mirror);
  const tone = Number(a.tone === b.tone);
  const all = 36 * shape + 32 * motif + 8 * frame + 6 * count + 10 * arrangement + 4 * symmetry + 4 * tone;
  return [twin ? 99 : framed ? 98 : Math.min(97, Math.round(all)), Math.round(shape * 100), Math.round(motif * 100), Math.round(frame * 100), Math.round(arrangement * 100)];
};

const reasonOf = (mode: Mode, a: Features, b: Features): Reason => {
  const { twin: variant, framed, family, primary, shared, sharedConstruction, frame, arrangement } = matches(a, b);
  const twin = variant || framed;
  if (mode === "shape") return "looks-alike";
  if (mode === "frame" && frame > 0) return frame < 1 ? "similar-frames" : a.frame === "none" ? "unframed" : "same-frame";
  if (mode === "arrangement" && arrangement >= 0.65) return primary ? "same-arrangement" : "same-arrangement-different-motif";
  if (twin) return "frame-variant";
  if (primary) return a.frame === b.frame ? "same-motif" : "same-motif-different-frame";
  if (family) return "same-family";
  if (shared > 0) return "shared-motif";
  if (mode === "motif" && sharedConstruction > 0) return "shared-construction-part";
  if (arrangement >= 0.65 && a.arrangement !== "single" && b.arrangement !== "single") return "same-arrangement-different-motif";
  if (frame === 1 && a.frame !== "none") return "same-frame";
  return "looks-alike";
};

export const writeSimilar = (records: readonly CrestRecord[], svgs: readonly string[], usage: readonly CrestPartUsage[]): void => {
  const total = records.length;
  if (total > 4096) throw new Error("Similarity records have room for 4096 crest ids");
  const partsById = new Map(usage.map(({ id, parts }) => [id, parts]));
  const features = records.map((record, i) => featuresOf(record, svgs[i], partsById.get(record.id)));
  // One byte per pair per mode while building. Each unordered pair is evaluated once.
  const tables = MODES.map(() => new Uint8Array(total * (total - 1) / 2));
  const pairAt = (a: number, b: number): number => Math.max(a, b) * (Math.max(a, b) - 1) / 2 + Math.min(a, b);
  for (let i = 1; i < total; i += 1) {
    for (let j = 0; j < i; j += 1) {
      const offset = pairAt(i, j);
      scoresOf(features[i], features[j]).forEach((score, mode) => { tables[mode][offset] = score; });
    }
  }

  const header = "// Generated by scripts/build-data.ts from the catalogue and finished SVGs. Run pnpm data to update.\n";
  const write = (name: string, rows: string[]): void => writeFileSync(
    `src/data/similar-${name}.data.ts`,
    `${header}export const rows: readonly string[] = [\n${rows.map((row) => `  "${row}",`).join("\n")}\n];\n`,
  );
  write("pairs", records.map((_, row) => Buffer.from(tables[0].subarray(pairAt(row, 0), pairAt(row, 0) + row)).toString("base64")));

  MODES.forEach((mode, at) => {
    const table = tables[at];
    write(mode, features.map((one, i) => {
      const top = features.map((_, j) => j).filter((j) => i !== j).sort((a, b) => {
        const pa = pairAt(i, a);
        const pb = pairAt(i, b);
        return table[pb] - table[pa] || tables[0][pb] - tables[0][pa] || a - b;
      }).slice(0, LIMIT);
      // The catalogue index (12 bits), integer score (7 bits) and bilingual reason code (4 bits) share three bytes.
      const row = Buffer.alloc(top.length * 3);
      top.forEach((j, index) => {
        const reason = reasonCode.get(reasonOf(mode, one, features[j]))!;
        row.writeUIntLE(j | (table[pairAt(i, j)] << 12) | (reason << 19), index * 3, 3);
      });
      return row.toString("base64");
    }));
  });
};
