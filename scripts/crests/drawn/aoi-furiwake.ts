// 二葉振り分け葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, fourth row, first column
// from the right: 二葉ふりわけ葵) and drawn with compass and ruler. Units are the page's: the ring's outer edge is 96 from the centre.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, toPath, vdist, vlen, vmul } from "../../construct/compass.ts";
import type { Circle, V } from "../../construct/compass.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const PART = "hollyhock";

// One leaf, tip up, about the point between its two curls: its tip 47 above them, a round lobe of 24 about a point 17.5 to the side
// and 7.5 up, a curl of 5 about a point 9.5 to the side, a bud from 6 to 42 up and 4.5 either side, and six pointed blades a side.
const LEAF: BookLeaf = { tip: 47, lobe: { c: [17.5, 7.5], r: 24 }, curl: { c: [9.5, 0], r: 5 }, bud: { low: 6, high: 42, half: 4.5 }, veins: [15, 36.5, 58, 79.5, 101, 122.5], blade: { share: 0.22, from: 6 } };
/** The left leaf: the point between its curls, and how far its tip leans clockwise from upright. The right leaf is this one turned half a turn about the centre. */
const AT: V = [-41, -16.5];
const LEAN = -7;

/** The ring's inner edge. */
const RING = 86.5;
// The stalk of the right leaf runs between two circles from the leaf's notch up and round to the ring: 6 wide at the leaf and 8
// where it runs into the ring. The left leaf's stalk is the same, turned half a turn.
const OUTER: Circle = { c: [-43, -24], r: 102 };
const INNER: Circle = { c: [-41, -24], r: 94 };

const within = (circ: Circle, p: V): boolean => vdist(circ.c, p) < circ.r;
const half = (p: V): V => vmul(p, -1);

export function futabaFuriwakeAoiBuild(c: Builder): void {
  const hair = WEIGHT.hair;
  const parts = bookLeaf(LEAF, hair);
  const lean = -LEAN * DEG;
  const onLeft = (p: V): V => [AT[0] + p[0] * Math.cos(lean) - p[1] * Math.sin(lean), AT[1] + p[0] * Math.sin(lean) + p[1] * Math.cos(lean)];
  // The four lobes, a white line larger: the stalks stop against them.
  const leftLobes: Circle[] = parts.lobes.map((lobe) => ({ c: onLeft(lobe.c), r: lobe.r + hair }));
  const lobes: Circle[] = [...leftLobes, ...leftLobes.map((lobe) => ({ c: half(lobe.c), r: lobe.r }))];
  // A stalk ends behind its leaf, on the line across the point between the curls, which the lobes cover.
  const tipward: V = [Math.sin(lean), -Math.cos(lean)];
  const behind = (p: V): boolean => (p[0] + AT[0]) * tipward[0] + (p[1] + AT[1]) * tipward[1] < 0;
  const inStalk = (p: V): boolean => within(OUTER, p) && !within(INNER, p) && behind(p);
  const inked = (p: V): boolean => {
    const out = vlen(p);
    if (out > R || lobes.some((lobe) => within(lobe, p))) return false;

    return out > RING || inStalk(p) || inStalk(half(p));
  };
  const stalks: Circle[] = [OUTER, INNER, { c: half(OUTER.c), r: OUTER.r }, { c: half(INNER.c), r: INNER.r }];
  const outlines = [...disc([0, 0], R), ...disc([0, 0], RING), ...[...stalks, ...lobes].flatMap((circ) => disc(circ.c, circ.r))];

  c.precision(2);
  c.guideCircle(C0, R);
  c.fill(PART, toPath(carveWhere(outlines, inked), { k: 1 }), "evenodd");
  fillBookLeaf(c, parts, { k: 1, at: AT, turn: LEAN });
  fillBookLeaf(c, parts, { k: 1, at: half(AT), turn: LEAN + 180 });
}
