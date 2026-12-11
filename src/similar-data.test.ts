import { writeFileSync } from "node:fs";

import { beforeEach, describe, expect, it, vi } from "vitest";

import { writeSimilar } from "../scripts/similar-data";
import { crest } from "./load";
import { MANIFEST, manifest } from "./manifest";
import type { CrestRecord } from "./manifest.types";
import { REASONS } from "./similar-reasons";

vi.mock("node:fs", () => ({ writeFileSync: vi.fn() }));

const rowsFor = (name: string): string[] => {
  const call = vi.mocked(writeFileSync).mock.calls.find(([path]) => path === `src/data/similar-${name}.data.ts`);
  if (call === undefined) throw new Error(`No similarity table for ${name}`);
  return String(call[1]).split("\n").map((line) => line.trim())
    .filter((line) => line.startsWith('"')).map((line) => JSON.parse(line.replace(/,$/, "")) as string);
};

describe("similarity data generation", () => {
  beforeEach(() => {
    vi.mocked(writeFileSync).mockClear();
  });

  it("writes pair scores and each mode's ranked and labelled rows from the catalogue", async () => {
    const records = ["maru-ni-mitsuba-aoi", "mitsuba-aoi", "mitsu-uroko", "janome"].map((id) => manifest(id)!);
    const drawings = await Promise.all(records.map(async ({ id }) => (await crest(id))!));
    const usage = records.slice(0, 2).map(({ id, name }) => ({ id, name, parts: new Set(["leaf-hollyhock"]) }));
    writeSimilar(records, drawings, usage);

    const pairs = rowsFor("pairs").map((row) => Buffer.from(row, "base64"));
    expect(pairs.map((row) => row.length)).toEqual([0, 1, 2, 3]);
    expect(pairs[1][0]).toBe(99);

    for (const mode of ["all", "shape", "motif", "frame", "arrangement"]) {
      const rows = rowsFor(mode);
      expect(rows).toHaveLength(records.length);
      for (const [index, row] of rows.entries()) {
        const bytes = Buffer.from(row, "base64");
        const entries = Array.from({ length: bytes.length / 3 }, (_, at) => bytes.readUIntLE(at * 3, 3));
        const scores = entries.map((entry) => (entry >> 12) & 127);
        expect(entries.map((entry) => entry & 4095).sort()).toEqual(records.map((_, other) => other).filter((other) => other !== index));
        expect(scores).toEqual([...scores].sort((left, right) => right - left));
      }
    }
    const nearest = Buffer.from(rowsFor("all")[0], "base64").readUIntLE(0, 3);
    expect(nearest & 4095).toBe(1);
    expect((nearest >> 12) & 127).toBe(99);
    expect(REASONS[nearest >> 19].id).toBe("frame-variant");
  });

  it("refuses a catalogue whose IDs do not fit the packed tables before writing files", () => {
    const oversized = Array<CrestRecord>(4097).fill(MANIFEST[0]);
    expect(() => writeSimilar(oversized, [], [])).toThrow("Similarity records have room for 4096 crest ids");
    expect(writeFileSync).not.toHaveBeenCalled();
  });
});
