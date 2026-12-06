// The Taikō paulownia, 太閤桐, struck from its cell in the 1892 crest book (frame 38, left page, row 2, fourth column from the right, the leftmost on its page): three
// long leaves hanging side by side, each with a panel of veins on it, and a flower stalk with paired buds standing on each.
//
// The frame: the middle leaf's axis is the upright through (0, 0), x to the right, y up, in the page's own units. The right half
// is struck and the left half is its mirror. Every compass width is a whole number. A white line is 2 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { arcTo, carve, carveWhere, circleCircle, disc, mirrored, nearest, seg, thickSeg, toPath, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };
const within = (circle: Circle, point: V, grow = 0): boolean => vdist(circle.c, point) <= circle.r + grow;
const turned = (v: V): V => [-v[1], v[0]];
const flipped = (v: V): V => [-v[0], v[1]];

/** What a taut band round two circles holds: the two circles and the two lines ruled to touch both. */
interface Band {
  a: Circle;
  b: Circle;
}
/** The direction from each circle's centre to where a line touching both, on the given side, touches it. */
const touching = (band: Band, side: 1 | -1): V => {
  const along = vunit(vsub(band.b.c, band.a.c));
  const lean = (band.a.r - band.b.r) / vdist(band.a.c, band.b.c);

  return vadd(vmul(along, lean), vmul(turned(along), side * Math.sqrt(1 - lean * lean)));
};
const bandEdges = (band: Band, grow = 0): [V, V][] =>
  ([1, -1] as const).map((side) => {
    const toward = touching(band, side);

    return [vadd(band.a.c, vmul(toward, band.a.r + grow)), vadd(band.b.c, vmul(toward, band.b.r + grow))];
  });
const cross = (o: V, a: V, b: V): number => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const inBand = (band: Band, point: V, grow = 0): boolean => {
  if (within(band.a, point, grow) || within(band.b, point, grow)) return true;
  const [[a1, b1], [a2, b2]] = bandEdges(band, grow);
  const turns = [cross(a1, b1, point), cross(b1, b2, point), cross(b2, a2, point), cross(a2, a1, point)];

  return turns.every((turn) => turn >= 0) || turns.every((turn) => turn <= 0);
};
const bandOutline = (band: Band, grow = 0): Piece[] => [...disc(band.a.c, band.a.r + grow), ...disc(band.b.c, band.b.r + grow), ...bandEdges(band, grow).map(([from, to]) => seg(from, to))];

/** The middle leaf: a round shoulder each side, a flat top between them, straight sides below a hollow, and a round foot. */
const SHOULDER: Circle = { c: [11, -9], r: 19 };
const FOOT: Circle = { c: [0, -63], r: 23 };
const TOP = 10;
/** The hollow under a shoulder: a circle of this radius touching the shoulder and the straight side. */
const HOLLOW_R = 14;
const HOLLOW: Circle = ((): Circle => {
  const x = FOOT.r + HOLLOW_R;
  const reach = SHOULDER.r + HOLLOW_R;

  return { c: [x, SHOULDER.c[1] - Math.sqrt(reach * reach - (x - SHOULDER.c[0]) ** 2)], r: HOLLOW_R };
})();
const inMiddleRight = (point: V, grow: number): boolean => {
  const [x, y] = point;
  if (within(SHOULDER, point, grow) || within(FOOT, point, grow)) return true;
  if (x <= FOOT.r + grow && y <= TOP + grow && y >= FOOT.c[1]) return true;
  // The three-cornered piece between the shoulder, the hollow and the side: its third corner stands a unit inside the side, so the piece overlaps the upright strip below the top.
  const corner: V = [FOOT.r - 1, HOLLOW.c[1]];
  const turns = [cross(HOLLOW.c, SHOULDER.c, point), cross(SHOULDER.c, corner, point), cross(corner, HOLLOW.c, point)];

  return (turns.every((turn) => turn >= 0) || turns.every((turn) => turn <= 0)) && !within(HOLLOW, point, -grow);
};
const inMiddle = (point: V, grow = 0): boolean => inMiddleRight([Math.abs(point[0]), point[1]], grow);
const both = (pieces: Piece[]): Piece[] => [...pieces, ...pieces.map(mirrored)];
const middleOutline = (grow = 0): Piece[] => [
  ...both([...disc(SHOULDER.c, SHOULDER.r + grow), ...disc(HOLLOW.c, HOLLOW.r - grow), seg([FOOT.r + grow, HOLLOW.c[1]], [FOOT.r + grow, FOOT.c[1]])]),
  ...disc(FOOT.c, FOOT.r + grow),
  seg([-SHOULDER.c[0], TOP + grow], [SHOULDER.c[0], TOP + grow]),
];

/** The panel of veins on the middle leaf: a taut band round three equal circles, two at the top and one at the foot. */
const PANEL_R = 10;
const PANEL_TOP: V = [9, -8];
const PANEL_FOOT: V = [0, -68];
const panelBands = (): Band[] => {
  const left: Circle = { c: flipped(PANEL_TOP), r: PANEL_R };
  const right: Circle = { c: PANEL_TOP, r: PANEL_R };
  const foot: Circle = { c: PANEL_FOOT, r: PANEL_R };

  return [{ a: left, b: right }, { a: right, b: foot }, { a: foot, b: left }];
};
const inPanel = (point: V, grow = 0): boolean => {
  const turns = [cross(flipped(PANEL_TOP), PANEL_TOP, point), cross(PANEL_TOP, PANEL_FOOT, point), cross(PANEL_FOOT, flipped(PANEL_TOP), point)];

  return panelBands().some((band) => inBand(band, point, grow)) || turns.every((turn) => turn >= 0) || turns.every((turn) => turn <= 0);
};

/** A leaf's veins, in the leaf's own frame, `along` its axis from foot to stalk and `across` it: a midrib of two white lines, and white veins that slope back from it toward the foot, one for each entry of `starts`. */
const MIDRIB = 2;
const veined = (along: number, across: number, starts: number[]): boolean => {
  const out = Math.abs(across);
  if (Math.abs(out - MIDRIB) <= GAP / 2) return true;

  return out > MIDRIB + GAP / 2 && starts.some((start) => Math.abs(along - start + (out - MIDRIB - GAP / 2)) <= Math.SQRT2 * (GAP / 2));
};
/** The lines that bound those veins, each vein ruled 30 out from the midrib, which is farther than any leaf is wide, set on the page by `place`. */
const veinLines = (from: number, to: number, starts: number[], place: (along: number, across: number) => V): Piece[] => {
  const inner = MIDRIB + GAP / 2;
  const reach = 30;
  const rise = Math.SQRT2 * (GAP / 2);

  return ([1, -1] as const).flatMap((side) => [
    seg(place(from, side * (MIDRIB - GAP / 2)), place(to, side * (MIDRIB - GAP / 2))),
    seg(place(from, side * inner), place(to, side * inner)),
    ...starts.flatMap((start) => [rise, -rise].map((shift) => seg(place(start + shift, side * inner), place(start + shift - reach, side * (inner + reach))))),
  ]);
};

const MIDDLE_VEINS = [-6, -15, -24, -33, -42, -51, -60, -69];
const middleLeaf = (): Region[] =>
  carveWhere(
    [...middleOutline(), ...panelBands().flatMap((band) => [...bandOutline(band), ...bandOutline(band, -GAP)]), ...veinLines(-90, 20, MIDDLE_VEINS, (along, across) => [across, along])],
    (point) => inMiddle(point) && !(inPanel(point) && (!inPanel(point, -GAP) || veined(point[1], point[0], MIDDLE_VEINS))),
  );

/** The right-hand leaf: a taut band round a larger circle at its foot and a smaller one at its stalk end, which the middle leaf hides. */
const SIDE: Band = { a: { c: [66, -42], r: 17 }, b: { c: [40, 1], r: 14 } };
const SIDE_PANEL: Band = { a: { c: [66, -42], r: 10 }, b: { c: [46, -9], r: 8 } };
const SIDE_VEINS = [38, 30, 22, 14, 6, -2];
const sideLeaf = (): Region[] => {
  const along = vunit(vsub(SIDE.b.c, SIDE.a.c));
  const across = turned(along);
  const place = (s: number, t: number): V => vadd(SIDE.a.c, vadd(vmul(along, s), vmul(across, t)));
  const own = (point: V): [number, number] => {
    const d = vsub(point, SIDE.a.c);

    return [d[0] * along[0] + d[1] * along[1], d[0] * across[0] + d[1] * across[1]];
  };

  return carveWhere([...bandOutline(SIDE), ...middleOutline(GAP), ...bandOutline(SIDE_PANEL), ...bandOutline(SIDE_PANEL, -GAP), ...veinLines(-20, 60, SIDE_VEINS, place)], (point) => {
    if (!inBand(SIDE, point) || inMiddle(point, GAP)) return false;
    const [s, t] = own(point);

    return !(inBand(SIDE_PANEL, point) && (!inBand(SIDE_PANEL, point, -GAP) || veined(s, t, SIDE_VEINS)));
  });
};

/** A bud: what two equal circles share, set with its middle at a point and its length along a direction. */
const bud = (middle: V, toward: V, radius: number, apart: number): Region => {
  const side = vmul(turned(vunit(toward)), apart / 2);
  const one: Circle = { c: vadd(middle, side), r: radius };
  const other: Circle = { c: vsub(middle, side), r: radius };
  const tips = circleCircle(one.c, one.r, other.c, other.r);
  const far = nearest(tips, vadd(middle, vmul(vunit(toward), radius)));
  const near = nearest(tips, vsub(middle, vmul(vunit(toward), radius)));

  return [arcTo(one, near, far, true), arcTo(other, far, near, true)];
};
/** A flower stalk: an upright stem with a bud on top, and pairs of buds on branches ruled out from it. A bud is given as its circles' radius and how far apart their centres stand. */
interface Stalk {
  x: number;
  foot: number;
  top: V;
  topBud: [number, number];
  sideBud: [number, number];
  branches: number[];
  out: V;
}
const MIDDLE_STALK: Stalk = { x: 0, foot: TOP, top: [0, 76], topBud: [13, 16], sideBud: [9, 10], branches: [14, 32, 46], out: [17, 14] };
const SIDE_STALK: Stalk = { x: 50, foot: 6, top: [50, 52], topBud: [13, 18], sideBud: [9, 10], branches: [13, 27], out: [15, 12] };
const stalk = (one: Stalk): Region[] => [
  thickSeg([one.x, one.foot], one.top, 4),
  bud(one.top, [0, 1], one.topBud[0], one.topBud[1]),
  ...one.branches.flatMap((height) =>
    ([1, -1] as const).flatMap((side) => {
      const from: V = [one.x, height];
      const out: V = [one.out[0] * side, one.out[1]];

      return [thickSeg(from, vadd(from, out), GAP), bud(vadd(from, out), out, one.sideBud[0], one.sideBud[1])];
    }),
  ),
];

/** Strikes the middle leaf, then the right-hand leaf and its mirror, then the three flower stalks. */
export const taikoKiriBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  const side = sideLeaf();
  const sideStalk = carve(stalk(SIDE_STALK), []);
  c.fill("paulownia", toPath(middleLeaf(), PLACING));
  c.fill("paulownia", toPath(side, PLACING));
  c.fill("paulownia", toPath(side.map((region) => region.map(mirrored)), PLACING));
  c.fill("paulownia", toPath(carve(stalk(MIDDLE_STALK), []), PLACING));
  c.fill("paulownia", toPath(sideStalk, PLACING));
  c.fill("paulownia", toPath(sideStalk.map((region) => region.map(mirrored)), PLACING));
};
