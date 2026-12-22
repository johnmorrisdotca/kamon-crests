// Five linked rings, one in the middle and four round it, from frame 16 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carveWhere, circleCircle, onPage, toPath, vdist } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const plain = { k: 1 };

export const ITSUTSU_KANAWA_NAKA = { spread: 43, outer: 53, inner: 44.5, gap: 2 } as const;

export function itsutsuKanawaNakaBuild(c: Builder): void {
  c.precision(3);
  const { spread, outer, inner, gap } = ITSUTSU_KANAWA_NAKA;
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
