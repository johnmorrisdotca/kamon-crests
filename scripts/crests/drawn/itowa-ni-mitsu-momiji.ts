// 糸に三ッもみぢ, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 44, left page, second row,
// fourth column from the right). Units are the page's, about the ring's centre, x right and y up.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { DEG, arcTo, onCircle, seg } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { fillPart } from "../library/layers.ts";
import { leafMaple } from "../library/leaf-maple.ts";
import { PAPER } from "../library/part.ts";

const motif = "maple";
/** The cell's ring: its band is 0.12 of the radius. */
const RING = 11.5;
/** The library leaf's second lobe and hind lobe, as fractions of its upright lobe: how far to the side and how far up from where the veins meet. */
const SECOND: V = [0.65, 0.64];
const HIND: V = [0.44, -0.3];
/** Half the stalk's width where it leaves the leaf and where the ring's white cuts it, as fractions of the upright lobe. */
const STALK = [0.085, 0.115];
/** The stalk starts this far behind where the veins meet, just behind the white arc at the leaf's foot. */
const FOOT = 0.09;

/** Three maple leaves, tips to the centre, their hind lobes and cut stalks meeting the ring's white. */
export function itowaNiMitsuMomijiBuild(c: Builder): void {
  const room = c.ring("ring-thread", R, RING) - RING_GAP;
  // Neighbouring second lobes stand a white line apart across the line between two leaves, which sets how far each tip stops short of the centre.
  const short = (size: number): number => (PAPER / 2 + SECOND[0] * size / 2) / Math.sin(60 * DEG) - (1 - SECOND[1]) * size;
  let size = room / (1 - HIND[1]);
  for (let i = 0; i < 20; i++) size *= room / Math.hypot(HIND[0] * size, (1 - HIND[1]) * size + short(size));
  const seat = size + short(size);
  const rim: Circle = { c: [0, 0], r: room };
  c.precision(3);
  c.group(() => {
    for (const turn of [0, 120, 240]) {
      const at = onCircle([0, 0], seat, (90 - turn) * DEG);
      const foot: V[] = [[-STALK[0] * size, seat + FOOT * size], [STALK[0] * size, seat + FOOT * size]];
      const cut: V[] = [-1, 1].map((side): V => [side * STALK[1] * size, Math.sqrt(room * room - (STALK[1] * size) ** 2)]);
      const stalk: Region = [seg(foot[0], cut[0]), arcTo(rim, cut[0], cut[1], false), seg(cut[1], foot[1]), seg(foot[1], foot[0])];
      fillPart(c, motif, [stalk], { k: 1, turn });
      leafMaple.build(c, at, turn + 180, size, { motif, paper: PAPER, profile: "crescent", stalk: false });
    }
  });
}
