import { RING_WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, onCircle } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R, circle } from "../../construct/geo.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";
import { sparrowOrnamented } from "../library/sparrow-ornamented.ts";

const sasa = "bamboo-grass";
const layout = (root: V, reach: number, turn: number): V => onCircle(root, reach, (90 - turn) * DEG);

function blade(c: Builder, at: V, turn: number, length: number, width: number, roundedBase = false): void {
  const centre = layout(at, length / 2, turn);
  leafLens.build(c, centre, turn, length, { motif: sasa, paper: PAPER, width, roundedBase });
}

/** The concentric borders and the central and opposed canopy leaves in 38 R4 C2. */
function canopy(c: Builder): number {
  c.precision(2);
  const innerRadius = 83.5;
  const room = innerRadius - RING_WEIGHT["ring-thin"];
  for (const [outer, inner] of [[R, R - RING_WEIGHT["ring-thread"]], [innerRadius, room]]) {
    c.guideCircle(C0, outer);
    c.guideCircle(C0, inner);
    c.fill("plain-ring", circle(C0, outer).join(circle(C0, inner)), "evenodd");
  }
  c.group(() => {
    blade(c, [0, room + .45], 180, 57, .63, true);
    for (const side of [-1, 1]) {
      const leaves = [[59, 62, 51], [64, 94, 44], [68, 119, 39], [73, 150, 33]] as const;
      for (const [station, turn, length] of leaves) {
        const root = layout([0, 0], room + .45, side * station);
        blade(c, root, -side * turn, length, .44);
      }
    }
  });
  return room;
}

/** The matched birds share the inner circular bank and meet only at the beak. */
export function yonezuZasaBuild(c: Builder): void {
  const room = canopy(c);
  const size = (room + .34) * 50 / 52.4;
  const beak: V = [0, -size / 4];
  c.group(() => {
    for (const mirror of [false, true]) {
      sparrowOrnamented.build(c, beak, 0, size, { motif: "sparrow", paper: PAPER, mirror });
    }
  });
}
