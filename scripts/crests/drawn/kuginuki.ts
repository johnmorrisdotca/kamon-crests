import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { carveWhere, inside, onPage, seg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";
import { interleave } from "./kaku.ts";

const PART = "nail-puller";
const polygon = (corners: V[]): Region => corners.map((point, i) => seg(point, corners[(i + 1) % corners.length]));
const box = (x: number, y: number): Region => polygon([[-x, y], [x, y], [x, -y], [-x, -y]]);

/** Two linked square nail pullers, in the crest's own frame (the centre at 0, y up, the layout circle at 100, drawn with `reach` for that 100). */
export interface Linked {
  /** The page radius the frame's 100 is drawn at. */
  reach: number;
  /** How far each square's middle stands from the centre, on the level line. */
  apart: number;
  /** From a square's middle to each of its corners. */
  corner: number;
  /** From a square's middle to each corner of its hole. */
  hole: number;
  /** The white left beside the edges of the square that passes over. */
  paper: number;
}

/**
 * 違い釘抜: two equal square nail pullers stood on their corners, side by side on the level line and linked like two links of a
 * chain. Above the level line the right one passes over the left one, below it the left one over the right one, and the one
 * beneath stops a narrow white short of the other's edges.
 */
export const chigaiKuginukiBuild = (c: Builder, o: Linked): void => {
  const placing: Placing = { k: o.reach / 100 };
  const reach = o.apart + o.corner;
  const grow = o.paper * Math.SQRT2;
  const lozenge = (x: number, half: number): Region => polygon([[x, half], [x + half, 0], [x, -half], [x - half, 0]]);
  const band = (x: number, outer: number, inner: number) => ([px, py]: V): boolean => {
    const d = Math.abs(px - x) + Math.abs(py);
    return d < outer && d > inner;
  };
  const [left, right] = [band(-o.apart, o.corner, o.hole), band(o.apart, o.corner, o.hole)];
  const [leftWide, rightWide] = [band(-o.apart, o.corner + grow, o.hole - grow), band(o.apart, o.corner + grow, o.hole - grow)];
  const level = seg([-reach, 0], [reach, 0]);
  const outlines = (x: number): Region => [...lozenge(x, o.corner), ...lozenge(x, o.hole)];
  const cuts = (x: number): Region => [...lozenge(x, o.corner + grow), ...lozenge(x, o.hole - grow)];
  c.guideCircle(C0, reach * placing.k);
  c.guideLine(onPage([-reach, 0], placing), onPage([reach, 0], placing));
  for (const x of [-o.apart, o.apart]) {
    c.guideLine(onPage([x, -o.corner], placing), onPage([x, o.corner], placing));
    for (const half of [o.corner, o.hole]) c.guidePath(toPath([lozenge(x, half)], placing));
  }
  c.fill(PART, toPath(carveWhere([...outlines(-o.apart), ...cuts(o.apart), level], (p) => left(p) && !(p[1] > 0 && rightWide(p))), placing), "evenodd");
  c.fill(PART, toPath(carveWhere([...outlines(o.apart), ...cuts(-o.apart), level], (p) => right(p) && !(p[1] < 0 && leftWide(p))), placing), "evenodd");
};

/** Frame 27, right r1c2. Two rectangular frames alternate above and below at their four crossings. */
export const kuginukiKuzushiBuild = (c: Builder): void => {
  const band = 12.5;
  const frame = (width: number, height: number, gap = 0): [Region, Region] => [
    box(width + gap, height + gap),
    box(width - band - gap, height - band - gap),
  ];
  interleave(c, [frame(90, 30)], [frame(48, 65)], [frame(90, 30, 1.6)], [frame(48, 65, 1.6)], 0, PART);
};

/** The layered nail pullers: the upright square's half-width and its hole's, the corner one's reach and its hole's, and the white where one lies over the other. */
const [upright, hole, corner, eye, paper] = [58, 15, 79, 24, 1.6];
/** How far the layered nail pullers reach from the centre: the corners of the upright square. */
export const KASANE_KUGINUKI_REACH = upright * Math.SQRT2;

/** Two squared nail pullers laid one over the other, one upright and one on its corner, at `k` of the size they have in the thin ring. */
export const kasaneKuginukiBuild = (c: Builder, k: number): void => {
  const square = (h: number): V[] => [[-h, h], [h, h], [h, -h], [-h, -h]];
  const diamond = (h: number): V[] => [[0, h], [h, 0], [0, -h], [-h, 0]];
  const edges = (points: V[]): Region => polygon(points);
  const gap = paper * Math.SQRT2;
  const outlines = [square(upright), square(hole), diamond(corner), diamond(eye), diamond(corner + gap), diamond(eye - gap)].flatMap(edges);
  const band = (outer: V[], inner: V[]) => (p: V): boolean => inside(edges(outer), p) && !inside(edges(inner), p);
  const front = band(diamond(corner), diamond(eye));
  const behind = band(square(upright), square(hole));
  const clear = band(diamond(corner + gap), diamond(eye - gap));
  c.fill(PART, toPath(carveWhere(outlines, (p) => front(p) || (behind(p) && !clear(p))), { k }), "evenodd");
};

/**
 * Frame 27, right r1c1. A square nail puller stood on its corner with a level bar driven through its hole: the bar lies over the
 * left half of the square, goes down through the hole and comes out from under the right half. The piece beneath stops a narrow
 * white short of the edges of the piece on top. The bar's four corners stand on the outer circle.
 */
export const uchishimeKannukiBuild = (c: Builder): void => {
  const [corner, hole, half, paper] = [71, 25, 14, 1.6];
  const reach = Math.sqrt(96 ** 2 - half ** 2);
  const grow = paper * Math.SQRT2;
  const lozenge = (h: number): Region => polygon([[0, h], [h, 0], [0, -h], [-h, 0]]);
  const level = (y: number): Region => [seg([-reach, y], [reach, y])];
  const upright = (x: number): Region => [seg([x, -half], [x, half])];
  const far = ([x, y]: V): number => Math.abs(x) + Math.abs(y);
  const inBar = ([x, y]: V): boolean => Math.abs(y) < half && Math.abs(x) < reach;
  c.guideCircle(C0, 96);
  c.guideCircle(C0, corner);
  c.guideCircle(C0, hole);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  c.fill(PART, toPath(carveWhere([...lozenge(corner), ...lozenge(hole), ...level(half + paper), ...level(-half - paper)], (p) => far(p) < corner && far(p) > hole && !(p[0] < 0 && Math.abs(p[1]) < half + paper)), { k: 1 }), "evenodd");
  c.fill(PART, toPath(carveWhere([...level(half), ...level(-half), ...upright(-reach), ...lozenge(hole - grow)], (p) => inBar(p) && (p[0] < 0 || far(p) < hole - grow)), { k: 1 }), "evenodd");
  c.fill(PART, toPath(carveWhere([...level(half), ...level(-half), ...upright(reach), ...lozenge(corner + grow)], (p) => inBar(p) && p[0] > 0 && far(p) > corner + grow), { k: 1 }), "evenodd");
};

/**
 * Frame 27, right r2c1. Two square nail pullers stood on their corners and linked like two links of a chain, with a level bar
 * driven through both holes: the bar lies over the left corner of each square and comes out from under the right corner of each.
 * Above the level line the right square passes over the left one, below it the left one over the right one. The piece beneath
 * stops a narrow white short of the edges of the piece on top. The bar's four corners stand on the outer circle.
 */
export const futatsuKugishimeKannukiBuild = (c: Builder): void => {
  const [apart, corner, hole, half, paper] = [24, 58, 38, 8, 1.6];
  const reach = Math.sqrt(96 ** 2 - half ** 2);
  const grow = paper * Math.SQRT2;
  const lozenge = (x: number, h: number): Region => polygon([[x, h], [x + h, 0], [x, -h], [x - h, 0]]);
  const level = (y: number): Region => [seg([-reach, y], [reach, y])];
  const upright = (x: number): Region => [seg([x, -half], [x, half])];
  const far = (x: number, [px, py]: V): number => Math.abs(px - x) + Math.abs(py);
  const band = (x: number, p: V, more = 0): boolean => far(x, p) < corner + more && far(x, p) > hole - more;
  const inBar = ([x, y]: V, more = 0): boolean => Math.abs(y) < half + more && Math.abs(x) < reach;
  const outlines = (x: number): Region => [...lozenge(x, corner), ...lozenge(x, hole), ...level(half + paper), ...level(-half - paper), ...level(0)];
  const cuts = (x: number): Region => [...lozenge(x, corner + grow), ...lozenge(x, hole - grow)];
  const bar = [...level(half), ...level(-half)];
  c.guideCircle(C0, 96);
  c.guideLine([4, 100], [196, 100]);
  for (const x of [-apart, apart]) {
    c.guideLine([100 + x, 100 - corner], [100 + x, 100 + corner]);
    c.guideCircle([100 + x, 100], corner);
    c.guideCircle([100 + x, 100], hole);
  }
  c.fill(PART, toPath(carveWhere([...outlines(-apart), ...cuts(apart)], (p) => band(-apart, p) && !(p[0] < -apart && inBar(p, paper)) && !(p[1] > 0 && band(apart, p, grow))), { k: 1 }), "evenodd");
  c.fill(PART, toPath(carveWhere([...outlines(apart), ...cuts(-apart)], (p) => band(apart, p) && !(p[0] < apart && inBar(p, paper)) && !(p[1] < 0 && band(-apart, p, grow))), { k: 1 }), "evenodd");
  c.fill(PART, toPath(carveWhere([...bar, ...upright(-reach), ...lozenge(-apart, hole - grow)], (p) => inBar(p) && (p[0] < -apart || far(-apart, p) < hole - grow)), { k: 1 }), "evenodd");
  c.fill(PART, toPath(carveWhere([...bar, ...lozenge(-apart, corner + grow), ...lozenge(apart, hole - grow)], (p) => inBar(p) && p[0] > -apart && far(-apart, p) > corner + grow && far(apart, p) < hole - grow), { k: 1 }), "evenodd");
  c.fill(PART, toPath(carveWhere([...bar, ...upright(reach), ...lozenge(apart, corner + grow)], (p) => inBar(p) && p[0] > apart && far(apart, p) > corner + grow), { k: 1 }), "evenodd");
};

/** The layered nail pullers in a thin ring. */
export const itowaNiKasaneKuginukiBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin", 96, 9.5);
  kasaneKuginukiBuild(c, 1);
};
