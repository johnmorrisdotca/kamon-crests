import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, onCircle, rotated, seg, thickArc, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

type Arc = Extract<Piece, { t: "A" }>;

const motif = "thread-spool";
const white = 2;
const strands = 6;
const turns = [0, 90, 180, 270];

const between = (a: number, b: number, t: number): number => a + (b - a) * t;
const inner = { from: [-15.5, 0.5] as V, to: [52, 49.5] as V, bow: 8.5 };
const outer = { from: [-43.5, 34.5] as V, to: [12.5, 86] as V, bow: 5.6 };
const swell = 6.5;

const lines = Array.from({ length: strands + 1 }, (_, i): Arc => {
  const t = i / strands;
  const out = swell * 4 * t * (1 - t);
  const point = (a: V, b: V, by: number): V => [between(a[0], b[0], t) + by, between(a[1], b[1], t) + by];
  const line = bowedArc(point(inner.from, outer.from, 0), point(inner.to, outer.to, out / Math.SQRT2), between(inner.bow, outer.bow, t));
  if (line.t !== "A") throw new Error("A strand follows an arc");

  return line;
});
/** A strand's edge runs on from the end of its arc back beneath the hank that covers its foot. */
const edge = (line: Arc, by: number): Arc => ({ ...line, r: line.r + by, a0: line.a0 - (line.a1 - line.a0) * 0.12 });
const end = (line: Arc, by: number): V => onCircle(line.c, line.r + by, line.a1);
const start = (line: Arc, by: number): V => onCircle(line.c, line.r + by, edge(line, by).a0);

const strand = (i: number): Region => {
  const [low, high] = [lines[i], lines[i + 1]];
  const [a, b] = [i === 0 ? 0 : white / 2, i === strands - 1 ? 0 : -white / 2];

  return [edge(low, a), bowedArc(end(low, a), end(high, b), -2), { ...edge(high, b), a0: high.a1, a1: edge(high, b).a0 }, seg(start(high, b), start(low, a))];
};
const quarter = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));
const along = (line: Arc): Region => thickArc(line.c, line.r, 2 * white, edge(line, 0).a0, line.a1);
const whole: Region = [edge(lines[0], 0), seg(end(lines[0], 0), end(lines[strands], 0)), { ...edge(lines[strands], 0), a0: lines[strands].a1, a1: edge(lines[strands], 0).a0 }, seg(start(lines[strands], 0), start(lines[0], 0))];
const cover: Region[] = [whole, along(lines[0]), along(lines[strands]), disc(end(lines[strands], 0), white)];

const hank = carve(Array.from({ length: strands }, (_, i) => strand(i)), cover.map((region) => quarter(region, 270)));
const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));
const corner = carve([polygon([[0, R], [25, 71], [-10, 45], [-45, 25], [-62, 34]])], [...cover, ...cover.map((region) => quarter(region, 270))]);
const middle = carve([polygon([[0, 24], [24, 0], [0, -24], [-24, 0]])], turns.flatMap((turn) => cover.map((region) => quarter(region, turn))));

export const itotsukiItomakiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of turns) {
    c.group(() => {
      c.fill(motif, toPath(hank, { k: 1, turn }), "evenodd");
      c.fill(motif, toPath(corner, { k: 1, turn }));
    });
  }
  c.fill(motif, toPath(middle, { k: 1 }));
};
