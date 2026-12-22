import type { Builder } from "../../construct/builder.ts";
import {
  DEG, arcTo, bowedArc, carveWhere, disc, inside, mirrored, onCircle, seg, thickArc, thickSeg, toPath, vadd, vdist, vmul, vsub, vunit,
} from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";

type Arc = Extract<Piece, { t: "A" }>;

const O: V = [0, 0];
const both = (regions: Region[]): Region[] => [...regions, ...regions.map((region) => region.map(mirrored))];
const cut = (a: V, b: V, bow: number, width = PAPER): Region => {
  const { c, r, a0, a1 } = bowedArc(a, b, bow) as Arc;
  return thickArc(c, r, width, a0, a1);
};

const apex: V = [0, 95];
const sideAt: V = [-10.7, 37.1];
const side: Circle = { c: sideAt, r: vdist(sideAt, apex) };
const edgeAt = (y: number): number => side.c[0] + Math.sqrt(side.r ** 2 - (y - side.c[1]) ** 2);
const rim = 2.2;

const wheel = 33.2;
const neck: Circle = { c: O, r: wheel + 1.7 };
const seamAlong: V = [Math.cos(30 * DEG), Math.sin(30 * DEG)];
const seamFrom: V = vmul([-seamAlong[1], seamAlong[0]], PAPER / 2);
const reach = vsub(seamFrom, side.c);
const along = reach[0] * seamAlong[0] + reach[1] * seamAlong[1];
const corner = vadd(seamFrom, vmul(seamAlong, -along + Math.sqrt(along ** 2 - (reach[0] ** 2 + reach[1] ** 2 - side.r ** 2))));
const foot = vadd(seamFrom, vmul(seamAlong, Math.sqrt(neck.r ** 2 - (PAPER / 2) ** 2)));

const fan: Region = [
  arcTo(side, corner, apex, true),
  arcTo({ c: [-side.c[0], side.c[1]], r: side.r }, apex, [-corner[0], corner[1]], true),
  seg([-corner[0], corner[1]], [-foot[0], foot[1]]),
  arcTo(neck, [-foot[0], foot[1]], foot, false),
  seg(foot, corner),
];

const base = 49.3;
const bodyHalf = 5.4;
const bodyTip: V = [0, 92.3];
const bodyLine = bowedArc([bodyHalf, base], bodyTip, -2.25) as Arc;
const bodyAt = (y: number): number => bodyLine.c[0] + Math.sqrt(bodyLine.r ** 2 - (y - bodyLine.c[1]) ** 2);
const short = (from: V, to: V): V => vsub(to, vmul(vunit(vsub(to, from)), rim));
const rib = (from: number, to: number): Region => {
  const start: V = [bodyAt(from), from];
  return thickSeg(start, short(start, [edgeAt(to), to]), PAPER);
};

const eye: V = [10.3, 41];
const eyeOut = vadd(eye, [2.4, .3]);
const cuts = both([
  thickArc(bodyLine.c, bodyLine.r, PAPER, bodyLine.a0, bodyLine.a1),
  thickSeg([0, base], [edgeAt(base) - rim, base], PAPER),
  thickSeg([bodyHalf, 33], [bodyHalf, base], PAPER),
  thickSeg([4.4, 64.6], [0, 70.6], 1.5),
  rib(54.9, 59.5), rib(60.5, 67.2), rib(66.1, 73.8), rib(71.7, 79.4), rib(77.3, 84.4), rib(82.9, 88.9),
  cut([bodyHalf, 46.4], short([bodyHalf, 46.4], [edgeAt(40), 40]), 1),
  thickSeg(eyeOut, short(eyeOut, [edgeAt(33.2), 33.2]), PAPER),
  thickSeg([bodyHalf, 37.5], short([bodyHalf, 37.5], corner), PAPER),
  disc(eye, 2.5),
]);
const pupils = both([disc(eye, 1.2)]);
const fanInk = carveWhere([fan, ...cuts, ...pupils].flat(), (point) =>
  pupils.some((part) => inside(part, point)) || (inside(fan, point) && !cuts.some((part) => inside(part, point))));

const hub = 7.3;
const spokes = Array.from({ length: 16 }, (_, i) => {
  const turn = (11.25 + 22.5 * i) * DEG;
  return thickSeg(onCircle(O, hub, turn), onCircle(O, wheel - 2.4, turn), PAPER);
});
const wheelParts = [disc(O, wheel), disc(O, hub + PAPER / 2), disc(O, hub - PAPER / 2), disc(O, 1.2), ...spokes];
const wheelInk = carveWhere(wheelParts.flat(), (point) => {
  const far = vdist(point, O);
  if (far > wheel || far < 1.2) return false;
  if (far > hub - PAPER / 2 && far < hub + PAPER / 2) return false;
  return !spokes.some((spoke) => inside(spoke, point));
});

export function yoshidaChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) c.group(() => c.fill("butterfly", toPath(fanInk, { k: 1, turn }), "evenodd"));
  c.fill("wheel", toPath(wheelInk, { k: 1 }), "evenodd");
}
