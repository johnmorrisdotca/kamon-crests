import type { Builder } from "../../construct/builder.ts";
import { arcA, carve, DEG, lineCircle, lineLine, moved, nearest, rotated, seg, shortArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fanRibOutline } from "../library/fan-rib.ts";

const k = 0.965;
const outer = 103;
const inner = 52;
const spread = 60.5;
const bar = 5.8;
const paper = 2;
const heel = 18.3;
const pivots: [V, V] = [[0, -12.8], [0, -74.3]];

/** A point `off` to the right of the ray that leaves the pivot `deg` clockwise from upright. */
const at = (deg: number, t: number, off = 0): V => [t * Math.sin(deg * DEG) + off * Math.cos(deg * DEG), t * Math.cos(deg * DEG) - off * Math.sin(deg * DEG)];
const reach = (deg: number, r: number, off: number): V => nearest(lineCircle(at(deg, 0, off), at(deg, 1, off), [0, 0], r), at(deg, r, off));
const turned = (region: Region, deg: number): Region => region.map((edge) => rotated(edge, -deg * DEG));

const bones = [-3, -1, 1, 3].map((n) => (n * spread) / 5);
const [l0, l1, r1, r0] = [reach(-spread, inner, -bar / 2), reach(-spread, outer, -bar / 2), at(spread, outer), at(spread, inner)];
const sheet: Region = [seg(l0, l1), shortArc({ c: [0, 0], r: outer }, l1, r1), seg(r1, r0), shortArc({ c: [0, 0], r: inner }, r0, l0)];
const ribs = [turned(fanRibOutline(inner + 2, bar, bar, "square"), -spread), ...bones.map((deg) => turned(fanRibOutline(inner + 2, 1.6, 7.6, "square"), deg))];
const butts = (more: number): Region[] => [-spread, ...bones].map((deg) => turned(fanRibOutline(heel, 2 + 2 * more, 5.8 + 2 * more, "round"), deg + 180));

/** The guard, a bar with a round butt; with `more` the white line round it. */
const guard = (more: number): Region => {
  const half = bar / 2 + more;
  const c = at(spread, -heel);
  const [a, b] = [reach(spread, outer + 1.5 + 9 * more, half), reach(spread, outer + 1.5 + 9 * more, -half)];
  const turn = (90 - spread) * DEG;

  return [seg(at(spread, -heel, half), a), shortArc({ c: [0, 0], r: outer + 1.5 + 9 * more }, a, b), seg(b, at(spread, -heel, -half)), arcA(c, half, turn + Math.PI / 2, turn + 1.5 * Math.PI)];
};
const body = [sheet, ...ribs, ...butts(0)];

/** Everything the upper fan covers, with the white line round it. */
const edge = bar / 2 + paper;
const apex = lineLine(at(-spread, 0, -edge), at(-spread, 1, -edge), at(spread, 0, edge), at(spread, 1, edge));
const [left, right] = [at(-spread, 130, -edge), at(spread, 130, edge)];
const cover: Region[] = [[seg(apex, right), seg(right, [0, 260]), seg([0, 260], left), seg(left, apex)], ...butts(paper), guard(paper)];

const put = (regions: Region[], pivot: V): Region[] => regions.map((region) => region.map((piece) => moved(piece, pivot)));

export const shimabaraOgiBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const [upper, lower] = pivots;
  const over = put(cover, upper);
  c.fill("fan", toPath(carve(put(body, lower), [...put([guard(paper)], lower), ...over]), { k }));
  c.fill("fan", toPath(carve(put([guard(0)], lower), over), { k }));
  c.fill("fan", toPath(carve(put(body, upper), put([guard(paper)], upper)), { k }));
  c.fill("fan", toPath(put([guard(0)], upper), { k }));
};
