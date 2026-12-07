// 三つ割り立ち葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 36, left page, second row, fourth column
// from the right) and drawn with compass and ruler. Units are the cell's: the outer edge of its ring is 98 from the centre.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, disc, lineCircle, nearest, onCircle, onPage, reversedRun, seg, thickArc, toPath } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const PART = "hollyhock";
const K = R / 98;
/** A white line is the package's hair weight on the page, so this much in the cell's units. */
const HAIR = WEIGHT.hair / K;

// The leaf, tip up about the point between its curls: its tip 43 above them, a round lobe of 21.5 about a point 16 to the side and
// 7 up, a curl of 6 about a point 12 to the side, a bud from 3 to 38 up and 5 either side, and six pointed blades a side.
const LEAF: BookLeaf = { tip: 43, lobe: { c: [16, 7], r: 21.5 }, curl: { c: [12, 0], r: 6 }, bud: { low: 3, high: 38, half: 5 }, veins: [17, 43, 69, 95, 121, 147], blade: { share: 0.22, from: 4 } };
const parts = bookLeaf(LEAF, HAIR);
/** Each outline traced clockwise on the page: the carved outlines go the other way, so they are run backwards (rule 11). */
const clockwise = (loops: Region[]): Region[] => loops.map(reversedRun);
const right = { ...parts, cells: clockwise(parts.cells), bud: reversedRun(parts.bud), blades: clockwise(parts.blades) };
/** The clipped half has no bud beside it: its bud is set past the tip, outside the half, so that nothing is cut for it. */
const halfParts = bookLeaf({ ...LEAF, bud: { low: LEAF.tip + 20, high: LEAF.tip + 30, half: 2 } }, HAIR);
/** How far the point between a leaf's curls stands from the centre: the leaf's tip is at the centre, where the three tips meet. */
const OUT = LEAF.tip;

// The ring, the branch that runs along it from the stalk, and the clipped half leaf at the branch's end.
const RING: [number, number] = [98, 95.5];
const BRANCH = { inner: 89.5, from: 270, to: 303 };
const JOIN = { inner: 91.5, from: 258 };
const HALF = { tip: -30, notch: -57 };

// The stalk of the leaf at the bottom, its notch down: a neck from the notch, then a horn that sweeps left between two circles and ends in
// a point on the outer one, its inner side ruled from the point to touch the inner circle.
const OUTER: Circle = { c: [-16.5, -52], r: 43 };
const INNER: Circle = { c: [-21.5, -55], r: 33.5 };
const NECK: [number, number] = [3.5, 10.5];
const POINT: V = onCircle(OUTER.c, OUTER.r, 146 * DEG);
const reach = Math.hypot(POINT[0] - INNER.c[0], POINT[1] - INNER.c[1]);
const TOUCH: V = onCircle(INNER.c, INNER.r, Math.atan2(POINT[1] - INNER.c[1], POINT[0] - INNER.c[0]) + Math.acos(INNER.r / reach));
// The stalk's foot laps into the branch.
const ALONG: Circle = { c: [0, 0], r: BRANCH.inner + 1.5 };
const foot: V = nearest(circleCircle(OUTER.c, OUTER.r, ALONG.c, ALONG.r), [4, -89]);
const neckOut: V = nearest(lineCircle([NECK[1], 0], [NECK[1], 1], ALONG.c, ALONG.r), [NECK[1], -89]);
const neckIn: V = nearest(lineCircle([NECK[0], 0], [NECK[0], 1], INNER.c, INNER.r), [NECK[0], -77]);
const NECK_TOP = -OUT + parts.notch + 1;
const stalkOutline: Region = [arcTo(OUTER, POINT, foot, true), arcTo(ALONG, foot, neckOut, true), seg(neckOut, [NECK[1], NECK_TOP]), seg([NECK[1], NECK_TOP], [NECK[0], NECK_TOP]), seg([NECK[0], NECK_TOP], neckIn), arcTo(INNER, neckIn, TOUCH, false), seg(TOUCH, POINT)];
const lobesBelow: Region[] = parts.lobes.map((lobe) => disc([lobe.c[0], -OUT + lobe.c[1]], lobe.r + HAIR));
const stalk: Region[] = clockwise(carve([stalkOutline], lobesBelow));

export function mitsuWariTachiAoiBuild(c: Builder): void {
  c.precision(2);
  const whole: Placing = { k: K };
  c.guideCircle(C0, R);
  c.guideSpokes(3, 0, R);
  c.fill(PART, toPath([reversedRun(disc([0, 0], RING[0])), disc([0, 0], RING[1])], whole), "evenodd");

  const mid = (RING[0] + RING[1]) / 2;
  const branchWidth = mid - BRANCH.inner;
  // The clipped half's tip and notch stand on one circle, at the angles read; its lobe hangs inward. The circle is the one that
  // leaves the half's farthest point a white line inside the ring.
  const halfPlacing = (on: number, turn: number): Placing => {
    const chord = 2 * on * Math.sin(((HALF.tip - HALF.notch) / 2) * DEG);
    const halfK = (chord / (LEAF.tip - halfParts.notch)) * K;
    // The half's middle line is the chord from its notch to its tip; it is turned so, and mirrored so that its lobe hangs inward.
    const tipAt = onCircle([0, 0], on * K, (HALF.tip - turn) * DEG);
    const notchAt = onCircle([0, 0], on * K, (HALF.notch - turn) * DEG);
    const swing = 90 - Math.atan2(tipAt[1] - notchAt[1], tipAt[0] - notchAt[0]) / DEG;
    const a = -swing * DEG;
    const tipLocal: V = [0, LEAF.tip * halfK];
    const tipTurned: V = [-tipLocal[0] * Math.cos(a) - tipLocal[1] * Math.sin(a), -tipLocal[0] * Math.sin(a) + tipLocal[1] * Math.cos(a)];

    return { k: halfK, turn: swing, at: [tipAt[0] - tipTurned[0], tipAt[1] - tipTurned[1]], mirror: true };
  };
  const along = (piece: Piece, t: number): V => (piece.t === "L" ? [piece.a[0] + (piece.b[0] - piece.a[0]) * t, piece.a[1] + (piece.b[1] - piece.a[1]) * t] : onCircle(piece.c, piece.r, piece.a0 + (piece.a1 - piece.a0) * t));
  const farthest = (placing: Placing): number =>
    Math.max(...halfParts.cells.flat().flatMap((piece) => Array.from({ length: 41 }, (_, i) => onPage(along(piece, i / 40), placing)).map(([x, y]) => Math.hypot(x - CX, y - CY) / K)));
  let low = 90;
  let high = RING[1];
  while (high - low > 1e-4) {
    const on = (low + high) / 2;
    if (farthest(halfPlacing(on, 0)) > RING[1] - HAIR) high = on;
    else low = on;
  }
  const on = low;

  // The unit built first is the one nearest the top, at the upper right; the others follow clockwise.
  for (const turn of [240, 0, 120]) {
    const unit: Placing = { k: K, turn };
    const down = (turn + 180) * DEG;
    fillBookLeaf(c, right, { k: K, turn, at: [OUT * K * Math.sin(down), OUT * K * Math.cos(down)] }, parts);
    // The stalk, then the branch; where the horn's outer circle runs into the ring, the two are one black.
    c.group(() => {
      c.fill(PART, toPath(stalk, unit), "evenodd");
      c.fill(PART, toPath(clockwise([thickArc([0, 0], BRANCH.inner + branchWidth / 2, branchWidth, BRANCH.from * DEG, BRANCH.to * DEG), thickArc([0, 0], (JOIN.inner + mid) / 2, mid - JOIN.inner, JOIN.from * DEG, BRANCH.from * DEG)]), unit), "evenodd");
    });
    const placing = halfPlacing(on, turn);
    c.group(() => {
      c.fill(PART, toPath(halfParts.cells, placing), "evenodd");
      for (const one of halfParts.blades) c.fill(PART, toPath([one], placing));
    });
  }
}
