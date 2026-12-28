// Standing water plantains set out from an individually measured 1892 plate.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carve, circleThrough, disc, mirrored, onCircle, reversedRun, shortArc, thickArc, thickSeg, toPath, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const paper = 1.6;
const origin: V = [0, 0];

const bend = (from: V, to: V, radius: number, side: 1 | -1): Extract<Piece, { t: "A" }> => {
  const [dx, dy] = vsub(to, from);
  const midpoint = vmul(vadd(from, to), .5);
  const near = vadd(midpoint, vmul([dy, -dx], side));

  return shortArc(circleThrough(from, to, radius, near), from, to) as Extract<Piece, { t: "A" }>;
};

const band = ({ c, r, a0, a1 }: Extract<Piece, { t: "A" }>, width: number): Region => thickArc(c, r, width, a0, a1);
const mirror = (region: Region): Region => region.map(mirrored);

interface Flower {
  centre: V;
  direction: number;
}

export interface OmodakaPlate {
  clockwise?: boolean;
  hub: V;
  top: number;
  shoulder: V;
  sideTip: V;
  cleft: number;
  outlineRadii: [upright: number, shoulder: number, lowerEdge: number];
  sideVein: [tip: V, radius: number];
  veinWidth: number;
  sprigRoot: V;
  flowers: [Flower, Flower, Flower, Flower, Flower];
  sprigScale: number;
  stemTop: V;
  stemFoot: V;
  stemRadius: number;
  stemWidths: [middle: number, outside: number];
}

export const standingOmodakaBuild = (builder: Builder, part: string, plate: OmodakaPlate): void => {
  const draw = (outlines: Region[]): void => builder.fill(part, toPath(plate.clockwise ? outlines.map(clockwiseOutline) : outlines, { k: 1, at: plate.hub }), "evenodd");
  const [uprightRadius, wingRadius, footRadius] = plate.outlineRadii;
  const wing = bend(plate.shoulder, plate.sideTip, wingRadius, 1);
  const underside = bend(plate.sideTip, [0, plate.cleft], footRadius, 1);
  const rightLeaf = [bend([0, plate.top], plate.shoulder, uprightRadius, 1), wing, underside];
  const leaf = [...rightLeaf, ...reversedRun(mirror(rightLeaf))];

  const [near, high, tip, far, low] = plate.flowers;
  const sprig = vsub(tip.centre, plate.sprigRoot);
  const lowerFork = vadd(plate.sprigRoot, vmul(sprig, .39));
  const upperFork = vadd(plate.sprigRoot, vmul(sprig, .7));
  const branches: [from: V, to: V, width: number][] = [
    [plate.sprigRoot, tip.centre, 3.5],
    [lowerFork, near.centre, 2.4],
    [lowerFork, low.centre, 2.4],
    [upperFork, high.centre, 2.4],
    [upperFork, far.centre, 2.4],
  ];
  const blooms = plate.flowers.flatMap(({ centre, direction }) =>
    [0, 120, 240].map((turn) => disc(onCircle(centre, 3.1 * plate.sprigScale, (direction + turn) * DEG), 3.6 * plate.sprigScale)));
  const margin = band(wing, paper * 2);
  const spray = carve([...branches.map(([from, to, width]) => thickSeg(from, to, width * plate.sprigScale)), ...blooms], [leaf, margin]);

  const leafMask = [leaf, band(underside, paper * 2), mirror(band(underside, paper * 2))];
  const [middleWidth, outsideWidth] = plate.stemWidths;
  const middleStem = carve([thickSeg([0, plate.cleft + 4], [0, plate.stemFoot[1]], middleWidth)], leafMask);
  const outerStem = carve([band(bend(plate.stemTop, plate.stemFoot, plate.stemRadius, -1), outsideWidth)], leafMask);
  const whiteVein = thickSeg(origin, [0, plate.top - 2], plate.veinWidth);
  const [veinTip, veinRadius] = plate.sideVein;
  const sideVein = band(bend(origin, veinTip, veinRadius, 1), plate.veinWidth);
  const face = carve([leaf], [disc(origin, 4.1), whiteVein, sideVein, mirror(sideVein)]);

  builder.precision(3);
  builder.guideCircle(C0, R);
  draw(spray);
  draw(spray.map(mirror));
  draw(middleStem);
  draw(outerStem);
  draw(outerStem.map(mirror));
  draw([...face, disc(origin, 2)]);
};
