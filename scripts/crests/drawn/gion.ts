// The Gion amulet, 祇園守: two crossed scrolls on a ring, tied where they cross, inside a band with a round head, a hooked
// band, a cloud and a ginkgo leaf. Struck and ruled in its own frame: the centre at (0, 0), x to the right, y up, the crest's
// circle at 100; the cloud's scalloped edge stands out beyond it to 106, which is where the layout circle is. Every measure is
// read from the crest's cell in the 1892 crest book (伊呂波分新撰紋帳, frame 31, left page, third row, third column from the
// right: ぎおんまもり).
//
// A scroll lies along a line through the centre at half a right angle. A point is placed along the scroll that rises to the
// right by `U`, and across it by `V`.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carveWhere, disc, mirrored, onCircle, reversedRun, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";
import { longLast } from "./leafy.ts";

const at = (x: number, y: number, r: number): Circle => ({ c: [x, y], r });
const O: V = [0, 0];
const ROOT = Math.SQRT2;
const within = (circ: Circle, p: V, grow = 0): boolean => vdist(circ.c, p) < circ.r + grow;
const round = (circ: Circle, grow = 0): Piece[] => disc(circ.c, circ.r + grow);
/** The endless line through two points, as a piece long enough to cross the whole crest. */
const ruled = (a: V, b: V): Piece => seg([a[0] - (b[0] - a[0]) * 300, a[1] - (b[1] - a[1]) * 300], [a[0] + (b[0] - a[0]) * 300, a[1] + (b[1] - a[1]) * 300]);
const upright = (x: number): Piece => ruled([x, 0], [x, 1]);
const level = (y: number): Piece => ruled([0, y], [1, y]);
const U = (p: V): number => (p[0] + p[1]) / ROOT;
const W = (p: V): number => (p[1] - p[0]) / ROOT;
/** The point `u` along the rising scroll and `w` across it. */
const placed = (u: number, w = 0): V => [(u - w) / ROOT, (u + w) / ROOT];
/** The line across the rising scroll, `u` along it. */
const across = (u: number): Piece => ruled(placed(u, 0), placed(u, 1));
/** The line along the rising scroll, `w` across it. */
const along = (w: number): Piece => ruled(placed(0, w), placed(1, w));
const flip = (p: V): V => [-p[0], p[1]];
const flipped = (circ: Circle): Circle => ({ c: flip(circ.c), r: circ.r });
/** Whether `p` lies to the left of the line from `a` towards `b`. */
const leftOf = (a: V, b: V, p: V): boolean => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0;

/** A white line round a piece that lies beside or over another. */
const GAP = 2.5;
/** A white line drawn inside a piece: the book's own line, which has no width, at the package's hair weight on the page, where the cloud's 106 meets the layout circle. */
const HAIR = (WEIGHT.hair * 106) / R;

// The ring behind the scrolls.
const RING_OUT = 64;
const RING_IN = 42;

// A scroll, as the one that rises to the right: a roll on its upper side and a shorter sheet on its lower side.
/** Half its width. */
const HALF = 13.5;
/** The sheet runs this far either way from the centre; beyond a white line the roll takes the scroll's whole width. */
const SHEET_END = 40;
const BLOCK = SHEET_END + 2;
/** The scroll's body ends here. */
const BODY_END = 62;
/** The roll's round face at the upper end: the part of a circle beyond a line across, with a white eye. */
const FACE_FROM = 64;
const FACE = { c: placed(56.3), r: 15.5 };
const EYE = { c: placed(68), r: 2 };
/** The round lower end, and the knob that stands on it. */
const END = { c: placed(-54.5), r: 15.5 };
const KNOB = { c: placed(-73.5), r: 3.5 };
/** The tie: four white lines across the scroll where the two cross, which leave three bands. */
const TIE: [number, number][] = [[-8, -6.4], [-3.2, -1.6], [1.6, 3.2], [6.4, 8]];

const tied = (u: number): boolean => TIE.some(([from, to]) => u > from && u < to);
const tieLines = TIE.flatMap(([from, to]) => [across(from), across(to)]);
const inScroll = (p: V): boolean => {
  const u = U(p);
  const w = W(p);
  if (Math.abs(w) >= HALF || tied(u) || u >= BODY_END) return false;
  if (u <= -BODY_END) return within(END, p);
  if (Math.abs(u) > BLOCK) return true;

  return w > HAIR / 2 || (w < -HAIR / 2 && Math.abs(u) < SHEET_END);
};
const scrollLines: Piece[] = [
  along(HALF), along(-HALF), along(HAIR / 2), along(-HAIR / 2), across(SHEET_END), across(-SHEET_END), across(BLOCK), across(-BLOCK), across(BODY_END), across(-BODY_END), ...round(END),
];
const inFace = (p: V): boolean => within(FACE, p) && U(p) > FACE_FROM && !within(EYE, p);
const faceLines: Piece[] = [...round(FACE), across(FACE_FROM), ...round(EYE)];
/** Everything a scroll covers, with the white line round it: what lies under or beside it is cut back to here. */
const CLEAR = HALF + GAP;
const underRising = (p: V): boolean => Math.abs(W(p)) < CLEAR;
const underFalling = (p: V): boolean => Math.abs(U(p)) < CLEAR;

// The ginkgo leaf below: a blade on the upright line and a wing each side.
const BLADE = 2.5;
const WING = 4.5;
/** A wing's upper edge, beyond the scroll's end. */
const WING_TOP = at(80, 13, 80);
/** The veins meet here, under the crossing. */
const ROOT_POINT: V = [0, -28];
/** Two ruled veins, by their angle from the upright line, and how far from the meeting point each runs. */
const VEINS = [14, 37];
const VEIN_RUN: [number, number] = [15, 60];
/** A curved vein, about the centre of the wing's upper edge, between two upright lines. */
const VEIN_ARC = 88;
const VEIN_ARC_RUN: [number, number] = [20, 56];
/** Two round bites in the lower edge, by their angle from the upright line. */
const BITES = [25, 39].map((angle) => ({ c: onCircle(O, 100, (angle - 90) * DEG), r: 3.5 }));

const veinWay = (angle: number): { d: V; n: V } => ({ d: [Math.sin(angle * DEG), -Math.cos(angle * DEG)], n: [Math.cos(angle * DEG), Math.sin(angle * DEG)] });
const onVein = (p: V): boolean => VEINS.some((angle) => {
  const { d, n } = veinWay(angle);
  const q: V = [p[0] - ROOT_POINT[0], p[1] - ROOT_POINT[1]];
  const far = q[0] * d[0] + q[1] * d[1];

  return Math.abs(q[0] * n[0] + q[1] * n[1]) < HAIR / 2 && far > VEIN_RUN[0] && far < VEIN_RUN[1];
});
const veinLines: Piece[] = VEINS.flatMap((angle) => {
  const { d, n } = veinWay(angle);
  const point = (far: number, off: number): V => [ROOT_POINT[0] + d[0] * far + n[0] * off, ROOT_POINT[1] + d[1] * far + n[1] * off];

  return [ruled(point(0, HAIR / 2), point(1, HAIR / 2)), ruled(point(0, -HAIR / 2), point(1, -HAIR / 2)), ...VEIN_RUN.map((far) => ruled(point(far, 0), point(far, 1)))];
});
/** What the scroll that falls to the right covers, with its end, its knob and the white line round them. */
const underFallingEnd = (p: V): boolean => (underFalling(p) && W(p) > -BODY_END) || within(flipped(END), p, GAP) || within(flipped(KNOB), p, GAP);
const inWing = (p: V): boolean => {
  if (!(vdist(O, p) < 100 && p[0] > WING && p[1] < 0 && !within(WING_TOP, p) && !underFallingEnd(p))) return false;
  if (BITES.some((bite) => within(bite, p)) || onVein(p)) return false;

  return !(Math.abs(vdist(WING_TOP.c, p) - VEIN_ARC) < HAIR / 2 && p[0] > VEIN_ARC_RUN[0] && p[0] < VEIN_ARC_RUN[1]);
};
const wingLines: Piece[] = [
  ...disc(O, 100), upright(WING), ...round(WING_TOP), across(-CLEAR), along(-BODY_END), ...round(flipped(END), GAP), ...round(flipped(KNOB), GAP),
  ...BITES.flatMap((bite) => round(bite)), ...veinLines,
  ...disc(WING_TOP.c, VEIN_ARC + HAIR / 2), ...disc(WING_TOP.c, VEIN_ARC - HAIR / 2), ...VEIN_ARC_RUN.map(upright),
];

// The band on the left, with its round head.
const BAND_IN = 77;
const HEAD = at(-66, 44, 13);
/** Above this level line the band runs up to its head and its upper end; below it, down to the leaf. */
const HEAD_BASE = 33;
/** The band's upper end is a point on the crest's circle, a white line round from the hooked band's tail; its upper edge runs from there to the head's top. */
const CUSP = onCircle(O, 100, 144 * DEG);
const HEAD_TOP: V = [HEAD.c[0], HEAD.c[1] + HEAD.r];
/** The band ends against the leaf's left wing, a white line from its upper edge. */
const BAND_LOW = at(-WING_TOP.c[0], WING_TOP.c[1], WING_TOP.r - GAP);
const inBand = (p: V): boolean => {
  const [x, y] = p;
  const r = vdist(O, p);
  if (!(x < 0 && r < 100) || within(flipped(FACE), p, GAP) || within(KNOB, p, GAP)) return false;
  if (within(HEAD, p)) return true;
  if (y >= HEAD_BASE) return r > BAND_IN && x < HEAD.c[0] && !leftOf(CUSP, HEAD_TOP, p);

  return r > BAND_IN && within(BAND_LOW, p);
};
const bandLines: Piece[] = [
  ...disc(O, 100), ...disc(O, BAND_IN), ...round(HEAD), level(HEAD_BASE), ruled(CUSP, HEAD_TOP), upright(HEAD.c[0]), ...round(BAND_LOW), ...round(flipped(FACE), GAP), ...round(KNOB, GAP),
];

// The hooked band over the top.
const HOOK_IN = 75;
/** The tail's lower edge: a line from its tip on the crest's circle to the point of the notch, where the band's slanted end begins. */
const TAIL: [V, V] = [[-80, 61], [-31, 79]];
/** The band's slanted end, from the notch's point down to the inner edge. */
const NOTCH_FOOT: V = [-43, 62];
/** The hook's round end, which wraps the right scroll's face. */
const HOOK_END = at(58.5, 56, 20);
const aboveTail = (p: V): boolean => leftOf(TAIL[0], TAIL[1], p);
const inHook = (p: V): boolean => {
  const r = vdist(O, p);
  if (!(r < 100 && p[1] > 0) || within(FACE, p, GAP)) return false;
  if (within(HOOK_END, p)) return true;
  if (!(r > HOOK_IN && HOOK_END.c[0] * p[1] - HOOK_END.c[1] * p[0] > 0)) return false;

  return !leftOf(NOTCH_FOOT, TAIL[1], p) || aboveTail(p);
};
const hookLines: Piece[] = [...disc(O, 100), ...disc(O, HOOK_IN), ...round(HOOK_END), ...round(FACE, GAP), ruled(TAIL[0], TAIL[1]), ruled(NOTCH_FOOT, TAIL[1]), level(0), ruled(O, HOOK_END.c)];

// The cloud on the right, the same above and below the level line through the centre.
const CLOUD_IN = 70;
/** The cloud is hollowed round the hook's end, and the same below. */
const HOLLOW = at(HOOK_END.c[0], HOOK_END.c[1], HOOK_END.r + GAP);
/**
 * Its outer edge is scalloped, standing out beyond the crest's circle: three round bumps above the level line and three below,
 * their tops 10, 30 and 50 degrees round from it, reaching 106 from the centre, and meeting 101.5 from it between them.
 */
const CLOUD_REACH = 106;
const SCALLOP_MEET = 101.5;
/** The bumps stand this many degrees apart, as the cell has them. */
const SCALLOP_STEP = 20;
/** The bumps' centres stand this far out, so that two neighbours cross at SCALLOP_MEET half way between them. */
const SCALLOP_OUT = (CLOUD_REACH ** 2 - SCALLOP_MEET ** 2) / (2 * (CLOUD_REACH - SCALLOP_MEET * Math.cos((SCALLOP_STEP / 2) * DEG)));
const SCALLOPS: Circle[] = [SCALLOP_STEP / 2, (3 * SCALLOP_STEP) / 2, (5 * SCALLOP_STEP) / 2].map((a) => ({ c: onCircle(O, SCALLOP_OUT, a * DEG), r: CLOUD_REACH - SCALLOP_OUT }));
/**
 * The curls: a white stem on the level line, from the recess between the two middle bumps, and a white curl standing on it above
 * and below. A curl leaves the stem at its foot and goes round, away from the edge, as far as this many degrees above its
 * centre's level line, so it stays open towards the edge.
 */
const CURL = at(91.5, 5, 5);
const CURL_END = 10;
const STEM_FROM = CURL.c[0];
const up = (p: V): V => [p[0], Math.abs(p[1])];
const inCloud = (p: V): boolean => {
  const q = up(p);
  const r = vdist(O, p);
  if (!((r < 100 || SCALLOPS.some((one) => within(one, q))) && r > CLOUD_IN && HOOK_END.c[1] * q[0] - HOOK_END.c[0] * q[1] > 0) || within(HOLLOW, q)) return false;
  if (q[1] < HAIR / 2 && q[0] > STEM_FROM) return false;

  const turn = Math.atan2(q[1] - CURL.c[1], q[0] - CURL.c[0]) / DEG;

  return !(Math.abs(vdist(CURL.c, q) - CURL.r) < HAIR / 2 && !(turn > -90 && turn < CURL_END));
};
const both = (circ: Circle, grow = 0): Piece[] => [...round(circ, grow), ...round(at(circ.c[0], -circ.c[1], circ.r), grow)];
const cloudLines: Piece[] = [
  ...disc(O, 100), ...disc(O, CLOUD_IN), ...both(HOLLOW), ...SCALLOPS.flatMap((one) => both(one)), ...both(CURL, HAIR / 2), ...both(CURL, -HAIR / 2),
  level(HAIR / 2), level(-HAIR / 2), upright(STEM_FROM), ruled(CURL.c, onCircle(CURL.c, 1, CURL_END * DEG)), ruled([CURL.c[0], -CURL.c[1]], onCircle([CURL.c[0], -CURL.c[1]], 1, -CURL_END * DEG)),
  ruled(O, HOOK_END.c), ruled(O, [HOOK_END.c[0], -HOOK_END.c[1]]),
];

/**
 * The Gion amulet, 祇園守. The ring first; then the scroll that rises to the right, which lies on top, with its tie; the
 * scroll that falls to the right, cut where it passes under; the ginkgo leaf, its right wing built in full and its left
 * where it stands; and round them, clockwise from the left, the band with its head, the hooked band and the cloud.
 */
export const gionMamoriBuild = (c: Builder, part: string, reach: number): void => {
  const placing: Placing = { k: reach / CLOUD_REACH };
  const carved = (lines: Piece[], inked: (p: V) => boolean): Region[] => longLast(carveWhere(lines, inked));
  const draw = (loops: Region[], mirror = false): void => c.fill(part, toPath(mirror ? loops : loops.map(reversedRun), { ...placing, ...(mirror ? { mirror: true } : {}) }));
  const cut = [along(CLEAR), along(-CLEAR)];
  const cutFalling = [across(CLEAR), across(-CLEAR)];

  c.guideCircle(C0, reach);
  for (const r of [RING_OUT, RING_IN]) c.guideCircle(C0, r * placing.k);

  // The ring, where no scroll lies over it and above the leaf.
  draw(carved([...disc(O, RING_OUT), ...disc(O, RING_IN), ...cut, ...cutFalling], (p) => {
    const r = vdist(O, p);

    return r < RING_OUT && r > RING_IN && !underRising(p) && !underFalling(p) && !(U(p) < 0 && W(p) < 0);
  }));

  // The scroll that rises to the right.
  c.group(() => {
    draw(carved([...scrollLines, ...tieLines], inScroll));
    draw(carved(faceLines, inFace));
    draw([round(KNOB)]);
  });
  // The scroll that falls to the right: the same scroll mirrored, cut where the first lies over it.
  c.group(() => {
    draw(carved([...scrollLines.map(mirrored), ...cut], (p) => inScroll(flip(p)) && !underRising(p)));
    draw(carved(faceLines, inFace), true);
    draw([round(KNOB)], true);
  });

  // The ginkgo leaf: the blade, the right wing, and the left wing where it stands.
  draw(carved([...disc(O, 100), upright(BLADE), upright(-BLADE), along(-CLEAR), across(-CLEAR)], (p) => vdist(O, p) < 100 && Math.abs(p[0]) < BLADE && U(p) < -CLEAR && W(p) < -CLEAR));
  const wing = carved(wingLines, inWing);
  draw(wing);
  draw(wing, true);

  // Round them: the band on the left, the hooked band over the top, the cloud on the right.
  draw(carved(bandLines, inBand));
  draw(carved(hookLines, inHook));
  draw(carved(cloudLines, inCloud));
};
