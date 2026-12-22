import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { arcA, carve, circleThrough, mirrored, reversedRun, seg, shortArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** How pointed a leaflet's tip is: each side of the tip is an arc of this many half-widths, so 1 would be a half circle. */
const POINT = 1.5;

/**
 * One leaflet of a palm leaf, the part every palm crest is drawn from: a straight blade from `root` to `tip`, `width` across where
 * its tip turns in a half circle and narrowing evenly to a sixth of that at the root.
 */
export interface Leaflet {
  root: V;
  tip: V;
  width: number;
}

/** The leaflet's outline, grown by `grow` all round so a neighbour can be cut clear of it. */
export const leafletOutline = ({ root, tip, width }: Leaflet, grow = 0): Region => {
  const u = vunit(vsub(tip, root));
  const n: V = [u[1], -u[0]];
  const half = width / 2;
  const w1 = half + grow;
  const w0 = width / 12 + grow;
  const cap = vsub(tip, vmul(u, half * Math.sqrt(2 * POINT - 1)));
  const r = POINT * half + grow;
  const turn = Math.atan2(u[1], u[0]);
  const lean = Math.acos((POINT - 1) / POINT);
  const base = vsub(root, vmul(u, grow));

  return [
    seg(vadd(base, vmul(n, w0)), vadd(cap, vmul(n, w1))),
    arcA(vsub(cap, vmul(n, (POINT - 1) * half)), r, turn - Math.PI / 2, turn - Math.PI / 2 + lean),
    arcA(vadd(cap, vmul(n, (POINT - 1) * half)), r, turn + Math.PI / 2 - lean, turn + Math.PI / 2),
    seg(vsub(cap, vmul(n, w1)), vsub(base, vmul(n, w0))),
    seg(vsub(base, vmul(n, w0)), vadd(base, vmul(n, w0))),
  ];
};

/** The white midrib down the leaflet's middle, from two thirds of its width short of its tip to its root. */
export const leafletMidrib = ({ root, tip, width }: Leaflet): Region => thickSeg(root, vsub(tip, vmul(vunit(vsub(tip, root)), width * 0.65)), WEIGHT.hair);

/**
 * The leaflets of one palm leaf, cut apart: the first stands whole and each after it is cut clear of those before it by a hair of
 * white, then every one is cut clear of `hub` the same way.
 */
export const leaflets = (blades: Leaflet[], hubMargin: Region[]): Region[] =>
  blades.flatMap((blade, i) => carve([leafletOutline(blade)], [leafletMidrib(blade), ...blades.slice(0, i).map((b) => leafletOutline(b, WEIGHT.hair)), ...hubMargin]));

// 棕櫚: the right half's seven leaflets, from the upright out, each root on the hub's outline and each tip read from the cell.
const UPRIGHT_RIGHT: Leaflet[] = [
  { root: [2.5, -52.4], tip: [15.3, 90.6], width: 19.5 },
  { root: [6.8, -55.2], tip: [44.4, 82], width: 19.5 },
  { root: [10.9, -57.9], tip: [69.2, 66], width: 19.5 },
  { root: [12.3, -59], tip: [87.5, 32.6], width: 19.5 },
  { root: [12.6, -61.5], tip: [92.3, 3.1], width: 19.5 },
  { root: [12.9, -64], tip: [88.4, -38.2], width: 19.5 },
  { root: [13.3, -67], tip: [76.5, -66.5], width: 19.5 },
];

// The hub, a five-sided cap with its point up, on a short stem that flares to a flat foot; the right half, from the top down.
const HUB_RIGHT: V[] = [[0, -50.8], [12.3, -58.8], [13.6, -67.1], [8.6, -70.2], [8.6, -84.4], [16, -91.8]];

const hubPolygon = (right: V[]): V[] => [...right, ...right.slice(1).reverse().map(([x, y]): V => [-x, y])];

/** A closed outline through `points` grown outward by `g`, each corner mitred. */
const grown = (points: V[], g: number): Region => {
  const k = points.length;
  const moved = points.map((p, i) => {
    const a = points[(i + k - 1) % k];
    const b = points[(i + 1) % k];
    const d1 = vunit(vsub(p, a));
    const d2 = vunit(vsub(b, p));
    const n1: V = [d1[1], -d1[0]];
    const n2: V = [d2[1], -d2[0]];
    const s = 1 + n1[0] * n2[0] + n1[1] * n2[1];

    return vadd(p, vmul(vadd(n1, n2), g / s));
  });

  return moved.map((p, i) => seg(p, moved[(i + 1) % k]));
};

const hubInk = (): Region => {
  const [apex, shoulder, corner, neck, flareTop, foot] = HUB_RIGHT;
  const right: Piece[] = [seg(apex, shoulder), seg(shoulder, corner), seg(corner, neck), seg(neck, flareTop), shortArc(circleThrough(flareTop, foot, 9, [20, -80]), flareTop, foot)];

  return [...right, seg(foot, [-foot[0], foot[1]]), ...reversedRun(right.map(mirrored))];
};

export const shuroBuild = (c: Builder): void => {
  c.precision(3);
  const hubMargin = [grown(hubPolygon(HUB_RIGHT), WEIGHT.hair)];
  const right = leaflets(UPRIGHT_RIGHT, hubMargin);
  c.fill("palm", toPath([...right, ...right.map((region) => reversedRun(region.map(mirrored)))], { k: 1 }));
  c.fill("palm", toPath([hubInk()], { k: 1 }));
};
