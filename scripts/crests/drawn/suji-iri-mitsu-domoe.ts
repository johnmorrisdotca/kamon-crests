import type { Builder } from "../../construct/builder.ts";
import {
  DEG, angleOf, arcA, carveWhere, circleCircle, disc, inside, nearest, onCircle, pieceEnd, pieceStart,
  reversedRun, rotated, seg, shortArc, thickArc, thickSeg, toPath, vadd, vsub, type Piece, type V,
} from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const centre: V = [0, 0];
const point = (r: number, deg: number): V => onCircle(centre, r, deg * DEG);
const hub = 12;
const curl: V = [20.5, 27];
const shoulder = vsub(curl, point(42, 12));
const start = nearest(circleCircle(curl, 30, centre, hub + 2), [14, -2]);
const tip = nearest(circleCircle(shoulder, 72, centre, R), [-54, 80]);
// The two circles have a common tangent at the point twelve degrees round the curl.
const seam = [
  arcA(curl, 30, angleOf(curl, start), 12 * DEG),
  arcA(shoulder, 72, 12 * DEG, angleOf(shoulder, tip)),
];
const nextSeam = seam.map((edge) => rotated(edge, -120 * DEG));
const blade = [
  ...seam,
  shortArc({ c: centre, r: R }, tip, pieceEnd(nextSeam[1])),
  ...reversedRun(nextSeam),
  shortArc({ c: centre, r: hub + 2 }, pieceStart(nextSeam[0]), start),
];

const strip = (edge: Piece, width: number) => edge.t === "L"
  ? thickSeg(edge.a, edge.b, width)
  : thickArc(edge.c, edge.r, width, edge.a0, edge.a1);
const notch: V[] = [point(100, 29), point(86, 23), point(101, 17)];
const notchShape = notch.map((p, i) => seg(p, notch[(i + 1) % notch.length]));

const polygon = (points: V[]) => points.map((a, i) => seg(a, points[(i + 1) % points.length]));
const fan = (origin: V, first: number, count: number, pitch: number, width: number) =>
  Array.from({ length: count }, (_, i) => {
    const direction = first + i * pitch;
    return polygon([
      origin, vadd(origin, point(160, direction - width / 2)), vadd(origin, point(160, direction + width / 2)),
    ]);
  });

export function sujiIriMitsuDomoeBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const edges = [...seam, ...nextSeam];
  const seams = edges.map((edge) => strip(edge, 2.8));
  const seamBorders = edges.map((edge) => strip(edge, 6.2));
  const plainRim = disc(centre, R - 1.9);
  const capEnds: [V, V] = [[-110, -48], [110, 62]];
  const cap = polygon([...capEnds, [110, 110], [-110, 110]]);
  const capFold = thickSeg(...capEnds, 1.9);
  const foot = disc([38, 56], 101);
  const footFold = [disc([38, 56], 100), disc([38, 56], 102)];
  const capRibs = fan([9, 16.5], 13, 30, 4.5, 2.2);
  const sweepRibs = fan([25, 8], -165, 46, 5.3, 2.65);
  const footRibs = fan([30, -11], -171, 32, 5.5, 2.7);
  const outlines = [blade, notchShape, plainRim, cap, capFold, foot, ...footFold, ...seams, ...seamBorders, ...capRibs, ...sweepRibs, ...footRibs];
  const unit = carveWhere(outlines.flat(), (p) => {
    if (!inside(blade, p) || inside(notchShape, p) || seams.some((zone) => inside(zone, p))) return false;
    if (!inside(plainRim, p) || seamBorders.some((zone) => inside(zone, p))) return true;
    if (inside(capFold, p) || inside(footFold[0], p) !== inside(footFold[1], p)) return false;
    const ribs = inside(cap, p) ? capRibs : inside(foot, p) ? sweepRibs : footRibs;
    return !ribs.some((rib) => inside(rib, p));
  });
  c.fill("basho-leaf", toPath([disc(centre, hub)], { k: 1 }));
  for (const turn of [0, 120, 240]) c.fill("basho-leaf", toPath(unit, { k: 1, turn }), "evenodd");
}
