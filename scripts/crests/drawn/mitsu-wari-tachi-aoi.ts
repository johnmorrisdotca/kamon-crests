// 三つ割り立ち葵, measured from its own cell in the 1892 crest book (frame 36, left page, second row, fourth column from the
// right) and drawn with compass and ruler. Units are the cell's: the outer edge of its ring is 98 from the centre.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, disc, lineCircle, mirrored, nearest, onCircle, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const PART = "hollyhock";
const K = R / 98;
const HAIR = WEIGHT.hair;

// One leaf stands with its tip down, 5 above the centre, and its notch up. Its right half is a round lobe and a ruled side.
const TIP: V = [0, 5];
const LOBE: Circle = { c: [16, 41], r: 21.5 };
const from = vsub(LOBE.c, TIP);
const far = Math.hypot(from[0], from[1]);
const lean = Math.atan2(from[1], from[0]) - Math.asin(LOBE.r / far);
const CORNER: V = vadd(TIP, vmul([Math.cos(lean), Math.sin(lean)], Math.sqrt(far * far - LOBE.r * LOBE.r)));
const NOTCH: V = nearest(lineCircle([0, 0], [0, 1], LOBE.c, LOBE.r), [0, 60]);
// The two halves lap a little over the middle line, so that no hairline shows between them.
const LAP = 0.3;
const lobe: Region = [seg(TIP, CORNER), arcTo(LOBE, CORNER, NOTCH, true), seg(NOTCH, [-LAP, NOTCH[1]]), seg([-LAP, NOTCH[1]], [-LAP, TIP[1]]), seg([-LAP, TIP[1]], TIP)];

// The bud on the leaf's middle line: the lens between two circles, 10 to 45 up and 5 either side.
const BUD: Circle = { c: [-28, 27.5], r: 33 };
const lens = (grow: number): Region => {
  const side: Circle = { c: BUD.c, r: BUD.r + grow };
  const [low, high] = lineCircle([0, 0], [0, 1], side.c, side.r).sort((a, b) => a[1] - b[1]);
  const right = arcTo(side, low, high, true);

  return [right, ...reversedRun([mirrored(right)])];
};

// The curl beside the notch, and the veins ruled from it to the edge.
const CURL: Circle = { c: [12, 48], r: 6 };
const HOOK = 215 * DEG;
const EYE: Circle = { c: onCircle(CURL.c, CURL.r / 2, HOOK), r: CURL.r / 2 };
const VEINS = [17, 43, 69, 95, 121, 147];
const veinEnds = (angle: number): [V, V] => {
  const way: V = [Math.sin(angle * DEG), -Math.cos(angle * DEG)];

  return [vadd(CURL.c, vmul(way, CURL.r)), vadd(CURL.c, vmul(way, 70))];
};
const whites = (bud: boolean): Region[] => [
  ...(bud ? [lens(HAIR)] : []),
  thickArc(CURL.c, CURL.r, HAIR, -80 * DEG, HOOK),
  thickArc(EYE.c, EYE.r, HAIR, HOOK, HOOK + 190 * DEG),
  disc(onCircle(EYE.c, EYE.r, HOOK + 190 * DEG), HAIR / 2),
  ...VEINS.map((angle) => thickSeg(...veinEnds(angle), HAIR)),
];
/** The black cells of the right half of a leaf; a clipped half at the ring has no bud beside it. */
const cells = (bud: boolean): Region[] => carve([lobe], whites(bud));

// The ring, the branch that runs along it from the stalk, and the clipped half leaf at the branch's end.
const RING: [number, number] = [98, 95.5];
const BRANCH = { inner: 89.5, from: 270, to: 303 };
const JOIN = { inner: 91.5, from: 258 };
const HALF = { tip: -30, notch: -57, on: 95 };

// The stalk of the leaf that points down: a neck beside the notch, then a horn that sweeps left between two circles and ends in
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
const stalkOutline: Region = [arcTo(OUTER, POINT, foot, true), arcTo(ALONG, foot, neckOut, true), seg(neckOut, [NECK[1], -55]), seg([NECK[1], -55], [NECK[0], -55]), seg([NECK[0], -55], neckIn), arcTo(INNER, neckIn, TOUCH, false), seg(TOUCH, POINT)];
const lobesBelow: Region[] = [disc([LOBE.c[0], -LOBE.c[1]], LOBE.r + HAIR), disc([-LOBE.c[0], -LOBE.c[1]], LOBE.r + HAIR)];
const stalk: Region[] = carve([stalkOutline], lobesBelow);

export function mitsuWariTachiAoiBuild(c: Builder): void {
  c.precision(2);
  const whole: Placing = { k: K };
  c.fill(PART, toPath([disc([0, 0], RING[0]), disc([0, 0], RING[1])], whole), "evenodd");

  const mid = (RING[0] + RING[1]) / 2;
  const branchWidth = mid - BRANCH.inner;
  const scale = (2 * HALF.on * Math.sin(((HALF.tip - HALF.notch) / 2) * DEG)) / (NOTCH[1] - TIP[1]);

  for (const turn of [0, 120, 240]) {
    const leaf: Placing = { k: K, turn: turn + 180 };
    const unit: Placing = { k: K, turn };
    c.group(() => {
      c.fill(PART, toPath([lens(0), ...cells(true)], leaf), "evenodd");
      c.fill(PART, toPath(cells(true), { ...leaf, mirror: true }), "evenodd");
    });
    // The stalk, then the branch; where the horn's outer circle runs into the ring, the two are one black.
    c.group(() => {
      c.fill(PART, toPath(stalk, unit), "evenodd");
      c.fill(PART, toPath([thickArc([0, 0], BRANCH.inner + branchWidth / 2, branchWidth, BRANCH.from * DEG, BRANCH.to * DEG), thickArc([0, 0], (JOIN.inner + mid) / 2, mid - JOIN.inner, JOIN.from * DEG, BRANCH.from * DEG)], unit), "evenodd");
    });
    // The clipped half: its tip and its notch stand on the ring's inner edge, and its lobe hangs inward.
    const tipAt = onCircle([0, 0], HALF.on * K, (HALF.tip - turn) * DEG);
    const swing = 90 - (HALF.tip + HALF.notch) / 2 + 90 + turn;
    const a = -swing * DEG;
    const k = scale * K;
    const tipTurned: V = [k * (TIP[0] * Math.cos(a) - TIP[1] * Math.sin(a)), k * (TIP[0] * Math.sin(a) + TIP[1] * Math.cos(a))];
    c.fill(PART, toPath(cells(false), { k, turn: swing, at: vsub(tipAt, tipTurned) }), "evenodd");
  }
}
