import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcA, carve, carveWhere, circleCircle, disc, onPage, thickArc, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const plain = { k: 1 };

export function itsutsuKanawaBuild(c: Builder): void {
  const k = R / 466;
  const spread = 263 * k;
  const outer = 203 * k;
  const band = 27 * k;
  const inner = outer - band;
  const gap = 1.4;
  const mid = outer - band / 2;
  const centres = [0, 1, 2, 3, 4].map((i): V => [spread * Math.sin(i * 72 * DEG), spread * Math.cos(i * 72 * DEG)]);
  const angleAt = (from: V, to: V): number => Math.atan2(to[1] - from[1], to[0] - from[0]);
  // Where ring `a` meets ring `b`: the crossing farther from the middle, and the one nearer it.
  const crossings = (a: V, b: V): [V, V] => {
    const [p, q] = circleCircle(a, mid, b, mid);
    return Math.hypot(...p) > Math.hypot(...q) ? [p, q] : [q, p];
  };
  const over = (ring: V, point: V): Region => thickArc(ring, mid, band + 2 * gap, angleAt(ring, point) - 16 * DEG, angleAt(ring, point) + 16 * DEG);
  c.guideCircle(C0, R);
  c.guideLine(onPage([0, -R], plain), onPage([0, R], plain));
  centres.forEach((centre, i) => {
    const before = centres[(i + 4) % 5];
    const after = centres[(i + 1) % 5];
    const cuts = [over(before, crossings(before, centre)[0]), over(after, crossings(centre, after)[1])];
    for (const other of [before, after]) {
      c.gapCircle(onPage(other, plain), outer + gap);
      c.gapCircle(onPage(other, plain), inner - gap);
    }
    c.fill("linked-rings", toPath(carve([disc(centre, outer)], [disc(centre, inner), ...cuts]), plain), "evenodd");
  });
}

/**
 * One ring in the middle and four round it, above, right, below and left, each passing over the middle of the crest. Every pair
 * of rings is linked: over at one of its two crossings and under at the other.
 */
export function itsutsuKanawaNakaBuild(c: Builder): void {
  c.precision(3);
  const [spread, outer, inner, gap] = [43, 52.5, 41.5, 1.2];
  const mid = (outer + inner) / 2;
  const centres: V[] = [[0, spread], [spread, 0], [0, -spread], [-spread, 0], [0, 0]];
  // Whether ring `i` lies over ring `j` at the crossing nearest `p`, read with ring `i` turned to the top.
  const over = (i: number, j: number, p: V): boolean => {
    if (i === 4) return !over(j, i, p);
    const a = i * 90 * DEG;
    const q: V = [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
    if (j === 4) return q[0] > 0;
    const k = (j - i + 4) % 4;
    if (k === 2) return q[0] < 0;
    const outerCrossing = Math.hypot(...q) > spread;

    return k === 1 ? !outerCrossing : outerCrossing;
  };
  const nearest = (i: number, j: number, p: V): V => {
    const [a, b] = circleCircle(centres[i], mid, centres[j], mid);

    return vdist(a, p) < vdist(b, p) ? a : b;
  };
  const inBand = (i: number, p: V, more: number): boolean => {
    const d = vdist(p, centres[i]);

    return d >= inner - more && d <= outer + more;
  };
  c.guideCircle(C0, R);
  c.guideLine(onPage([0, R], plain), onPage([0, -R], plain));
  c.guideLine(onPage([-R, 0], plain), onPage([R, 0], plain));
  c.guideCircle(C0, spread);
  const circles = centres.flatMap((centre) => [outer, inner, outer + gap, inner - gap].map((r) => arcA(centre, r, 0, 2 * Math.PI)));
  for (const i of [0, 1, 2, 3, 4]) {
    const above = [0, 1, 2, 3, 4].filter((j) => j !== i);
    for (const j of above) {
      c.gapCircle(onPage(centres[j], plain), outer + gap);
      c.gapCircle(onPage(centres[j], plain), inner - gap);
    }
    const inked = (p: V): boolean => inBand(i, p, 0) && !above.some((j) => inBand(j, p, gap) && over(j, i, nearest(i, j, p)));
    c.fill("linked-rings", toPath(carveWhere(circles, inked), plain));
  }
}
