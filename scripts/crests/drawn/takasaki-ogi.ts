import type { Builder } from "../../construct/builder.ts";
import { angleOf, arcA, carve, DEG, lineCircle, moved, nearest, onCircle, rotated, seg, shortArc, toPath, vadd, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fanRibOutline } from "../library/fan-rib.ts";

const paper = 2;
const bar = 6;
const heel = 19;
const pivot: V = [-2.6, 27.4];
const window = { c: [0, 0] as V, r: 54.5 };

/** The jagged edge: twelve points on the circle of the crest and the notches halfway between them on a smaller one, clockwise from the top. */
const jag = (i: number): V => onCircle([0, 0], i % 2 === 0 ? R : 83.5, (90 - i * 15) * DEG);
const [start, end] = [jag(-4), jag(4)];

/** The guard's outer edge runs to the point at the right, the paper's other edge to the point at the left; both touch a circle about the pivot. */
const guardDeg = 90 - (angleOf(pivot, end) + Math.asin(bar / 2 / vdist(pivot, end))) / DEG;
const leftDeg = 90 - (angleOf(pivot, start) - Math.asin(bar / 2 / vdist(pivot, start))) / DEG;

/** A point `off` to the right of the ray that leaves the pivot `deg` clockwise from upright. */
const at = (deg: number, t: number, off = 0): V => vadd(pivot, [t * Math.sin(deg * DEG) + off * Math.cos(deg * DEG), t * Math.cos(deg * DEG) - off * Math.sin(deg * DEG)]);
const placed = (region: Region, deg: number): Region => region.map((edge) => moved(rotated(edge, -deg * DEG), pivot));
const cross = (deg: number, off: number, hint: V): V => nearest(lineCircle(at(deg, 0, off), at(deg, 1, off), window.c, window.r), hint);

const [l0, r0] = [cross(leftDeg, -bar / 2, [-42, 36]), cross(guardDeg, 0, [42, 40])];
const edge = Array.from({ length: 9 }, (_, i) => jag(i - 4));
const sheet: Region = [seg(l0, start), ...edge.slice(1).map((p, i) => seg(edge[i], p)), seg(end, r0), shortArc(window, r0, l0)];
const bones = [-37.5, 0, 37.5];
const leftRib: Region = [seg(at(leftDeg, 0, -bar / 2), at(leftDeg, 46, -bar / 2)), seg(at(leftDeg, 46, -bar / 2), at(leftDeg, 46, bar / 2)), seg(at(leftDeg, 46, bar / 2), at(leftDeg, 0, bar / 2)), seg(at(leftDeg, 0, bar / 2), at(leftDeg, 0, -bar / 2))];
const ribs = bones.map((deg) => placed(fanRibOutline(36, 2, 8.6, "square"), deg));
const butts = [leftDeg, ...bones].map((deg) => placed(fanRibOutline(heel, 2, 8.6, "round"), deg + 180));

/** The guard, a bar with a round butt; with `more` the white line round it. */
const guard = (more: number): Region => {
  const half = bar / 2 + more;
  const c = at(guardDeg, -heel);
  const turn = (90 - guardDeg) * DEG;

  return [seg(at(guardDeg, -heel, half), at(guardDeg, 110, half)), seg(at(guardDeg, 110, half), at(guardDeg, 110, -half)), seg(at(guardDeg, 110, -half), at(guardDeg, -heel, -half)), arcA(c, half, turn + Math.PI / 2, turn + 1.5 * Math.PI)];
};
const corners: V[] = [[-200, -200], [200, -200], [200, 200], [-200, 200]];
const outside: Region = [...corners.map((p, i) => seg(p, corners[(i + 1) % 4])), ...Array.from({ length: 24 }, (_, i) => seg(jag(i), jag(i + 1)))];
const before = guard(paper).map((piece) => rotated(piece, 120 * DEG));

const fan = carve([sheet, leftRib, ...ribs, ...butts], [guard(paper), before]);
const bow = carve([guard(0)], [outside]);

export const takasakiOgiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, window.r);
  for (const turn of [0, 120, 240]) {
    c.fill("fan", toPath(fan, { k: 1, turn }));
    c.fill("fan", toPath(bow, { k: 1, turn }));
  }
};
