// Frames are measured (rule 18): a motif set in the package's 隅切り角 has the plain crest's frame, and is as large as it can be with the
// package's white between it and the frame's inner outline, as a ringed motif stands the white inside its ring (rule 6).
import { describe, expect, it } from "vitest";

import { RING_GAP } from "../scripts/construct/builder";
import { make } from "../scripts/construct/make";
import { ALL } from "../scripts/crests/index";
import { SUMIKIRI_SIDE, SUMIKIRI_SLANT } from "../scripts/crests/plain-forms";
import { piecesOf } from "../scripts/test-helpers";

type XY = [number, number];

/** How far a point stands from the centre across the upright and level lines, and across the lines at half a right angle. */
const across = (p: XY): [number, number] => {
  const [x, y] = [Math.abs(p[0] - 100), Math.abs(p[1] - 100)];

  return [Math.max(x, y), (x + y) / Math.SQRT2];
};

/** How far some path data reaches both ways: the ends of its lines, and every point of its arcs. */
const farthest = (d: string): [number, number] => {
  const best: [number, number] = [0, 0];
  const off = (p: XY): void => {
    const [side, slant] = across(p);
    best[0] = Math.max(best[0], side);
    best[1] = Math.max(best[1], slant);
  };
  for (const piece of piecesOf(d)) {
    off(piece.a);
    off(piece.b);
    if (piece.t !== "A") continue;
    const [a, m, b] = [piece.a, piece.mid, piece.b];
    const det = 2 * (a[0] * (m[1] - b[1]) + m[0] * (b[1] - a[1]) + b[0] * (a[1] - m[1]));
    const sq = (p: XY): number => p[0] * p[0] + p[1] * p[1];
    const c: XY = [(sq(a) * (m[1] - b[1]) + sq(m) * (b[1] - a[1]) + sq(b) * (a[1] - m[1])) / det, (sq(a) * (b[0] - m[0]) + sq(m) * (a[0] - b[0]) + sq(b) * (m[0] - a[0])) / det];
    const at = (p: XY): number => Math.atan2(p[1] - c[1], p[0] - c[0]);
    const span = (from: number, to: number): number => (((to - from) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    const forward = span(at(a), at(m)) < span(at(a), at(b));
    const sweep = forward ? span(at(a), at(b)) : -span(at(b), at(a));
    for (let i = 1; i < 64; i += 1) {
      const angle = at(a) + (sweep * i) / 64;
      off([c[0] + piece.r * Math.cos(angle), c[1] + piece.r * Math.sin(angle)]);
    }
  }

  return best;
};

const plain = make(ALL.find((def) => def.id === "sumikiri-kaku") as (typeof ALL)[number]).shapes[0].d;
const framed = ALL.filter((def) => def.variantSource !== undefined && def.motifs.some((use) => use.motif === "cut-corner-square"));

describe("a motif in the package's cut-corner square", () => {
  it("is drawn in some variants", () => {
    expect(framed.length).toBeGreaterThan(0);
  });

  for (const def of framed) {
    it(`${def.id} has the plain crest's frame, and its motif is as large as it can be with the package's white inside the frame`, () => {
      const { shapes } = make(def);
      expect(shapes[0].d).toBe(plain);
      const reach = shapes.slice(1).map((shape) => farthest(shape.d));
      const side = Math.max(...reach.map(([one]) => one)) - (SUMIKIRI_SIDE - RING_GAP);
      const slant = Math.max(...reach.map(([, one]) => one)) - (SUMIKIRI_SLANT - RING_GAP);
      expect(side).toBeLessThan(0.05);
      expect(slant).toBeLessThan(0.05);
      expect(Math.max(side, slant)).toBeGreaterThan(-0.1);
    });
  }
});
