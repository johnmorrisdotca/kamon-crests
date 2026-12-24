import type { Builder } from "../../construct/builder.ts";
import { arcA, carveWhere, onPage, toPath, vdist } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const plain = { k: 1 };
const spread = 43;
const outer = 53;
const inner = 44.5;
const gap = 1.8;

type Ring = "top" | "right" | "bottom" | "left" | "middle";
const centres: Record<Ring, V> = { middle: [0, 0], top: [0, spread], right: [spread, 0], bottom: [0, -spread], left: [-spread, 0] };
const rings: Ring[] = ["middle", "top", "right", "bottom", "left"];

/** The rings that pass over each ring, and the side of the page where each does. */
const above: Record<Ring, [Ring, (p: V) => boolean][]> = {
  middle: [["top", ([x]) => x > 0], ["right", () => true], ["bottom", ([x]) => x < 0], ["left", ([, y]) => y > 0]],
  top: [["middle", ([x]) => x < 0], ["right", ([x, y]) => x + y > spread], ["left", ([x, y]) => y - x < spread]],
  right: [["top", ([x, y]) => x + y < spread], ["bottom", ([x, y]) => x - y > spread], ["left", ([, y]) => y < 0]],
  bottom: [["middle", ([x]) => x > 0], ["right", ([x, y]) => x - y < spread], ["left", () => true]],
  left: [["middle", ([, y]) => y < 0], ["top", ([x, y]) => y - x > spread], ["right", ([, y]) => y > 0]],
};

export function nakairiItsutsuKanawaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideLine(onPage([0, R], plain), onPage([0, -R], plain));
  c.guideLine(onPage([-R, 0], plain), onPage([R, 0], plain));
  c.guideCircle(C0, spread);
  const inBand = (ring: Ring, p: V, more: number): boolean => {
    const d = vdist(p, centres[ring]);

    return d >= inner - more && d <= outer + more;
  };
  const circles = rings.flatMap((ring) => [outer, inner, outer + gap, inner - gap].map((r) => arcA(centres[ring], r, 0, 2 * Math.PI)));
  for (const ring of rings) {
    for (const [other] of above[ring]) {
      c.gapCircle(onPage(centres[other], plain), outer + gap);
      c.gapCircle(onPage(centres[other], plain), inner - gap);
    }
    if (ring === "bottom") c.gapCircle(onPage(centres.top, plain), outer + gap);
    const inked = (p: V): boolean => inBand(ring, p, 0)
      && !above[ring].some(([other, side]) => side(p) && inBand(other, p, gap))
      && !(ring === "bottom" && vdist(p, centres.top) <= outer + gap);
    c.fill("linked-rings", toPath(carveWhere(circles, inked), plain));
  }
}
