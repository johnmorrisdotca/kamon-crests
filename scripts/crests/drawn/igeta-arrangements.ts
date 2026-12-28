import type { Builder } from "../../construct/builder.ts";
import { carve, pieceEnd, pieceStart, rotated, seg, toPath, thickSeg, DEG, onCircle, disc } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { centred } from "./arms.ts";

const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));

const signedArea = (loop: Region): number => loop.reduce((area, edge) => {
  const [ax, ay] = pieceStart(edge);
  const [bx, by] = pieceEnd(edge);
  return area + ax * by - ay * bx;
}, 0);

/** The rails used for the separate overlapping well-frame cell. */
const stackedRails = (): Region[] => {
  const w = 21;
  const off = 42;
  const long = 72;
  const bars: Region[] = [];
  for (const lean of [45, -45]) {
    const along = [Math.cos(lean * DEG), Math.sin(lean * DEG)];
    const across = [Math.cos((lean + 90) * DEG), Math.sin((lean + 90) * DEG)];
    for (const side of [-1, 1]) {
      const mid: V = [across[0] * off * side, across[1] * off * side];
      const from: V = [mid[0] - along[0] * long, mid[1] - along[1] * long];
      const to: V = [mid[0] + along[0] * long, mid[1] + along[1] * long];
      bars.push(thickSeg(from, to, w));
    }
  }
  return bars;
};

export const kasaneIgetaBuild = (c: Builder): void => {
  const beams = stackedRails();
  const laid = ([x, y]: V, shift: number): V => [1.2 * x, 0.84 * (y + shift)];
  const stacked = [-21, 21].flatMap((shift) =>
    beams.map((beam) => beam.map((edge) => seg(laid(pieceStart(edge), shift), laid(pieceEnd(edge), shift)))));
  const { placing } = centred([stacked], R, true);
  const outside = carve(stacked, []).filter((loop) => signedArea(loop) > 0);
  const side = polygon([[42, 0], [57, 11], [72, 0], [57, -11]]);
  const centre = polygon([[-6, 0], [0, 5], [6, 0], [0, -5]]);
  const upper = polygon([[-42, 22], [0, 50], [42, 22], [31, 13], [25, 17], [31, 22], [12, 35], [0, 28],
    [-12, 35], [-31, 22], [-25, 17], [-31, 13]]);
  const opposite = (loop: Region): Region => loop.map((edge) => rotated(edge, Math.PI));

  c.guideCircle(C0, R);
  const openings = [side, opposite(side), centre, upper, opposite(upper)];
  c.fill("well-frame", toPath(outside, placing).join(toPath(openings, { k: 1 })), "evenodd");
};

const PART = "well-frame";

interface SquareFace {
  readonly u: V;
  readonly v: V;
}

/** The four beams of a well face in its two projected directions. */
const faceRails = ({ u, v }: SquareFace, depth: number, width = 8): [Region[], Region[]] => {
  const origin: V = [0, 23 + depth];
  const point = (a: number, b: number): V => [origin[0] + u[0] * a + v[0] * b, origin[1] + u[1] * a + v[1] * b];
  const rail = (from: V, to: V): Region => thickSeg(from, to, width);
  const along = [11, 61].map((t) => rail(point(-7, t), point(79, t)));
  const across = [11, 61].map((t) => rail(point(t, -7), point(t, 79)));
  return [along, across];
};

/** Frame 6, right r2c4. Three open well faces meet at the front corner of an isometric figure. */
export const mitsuIgetaBuild = (c: Builder): void => {
  const a: V = [-Math.sqrt(3) / 2, 0.5];
  const b: V = [Math.sqrt(3) / 2, 0.5];
  const down: V = [0, -1];
  const faces: SquareFace[] = [{ u: a, v: b }, { u: a, v: down }, { u: b, v: down }];
  const bands = faces.map((face) => faceRails(face, 0, 9.5));
  const { placing } = centred([bands.flat(2)], R, true);
  for (let i = 0; i < bands.length; i += 1) {
    const [over, under] = bands[i];
    const [clearance] = faceRails(faces[i], 0, 12.8);
    c.group(() => {
      c.fill(PART, toPath(carve(under, clearance), placing));
      c.fill(PART, toPath(over, placing));
    });
  }
};

const turn = (regions: Region[], degrees: number): Region[] => regions.map((region) => region.map((piece) => rotated(piece, degrees * DEG)));

/**
 * Frame 6, right r3c4. A thread ring holds a round field cut by white lines: a small hexagon at the middle, three straight lines
 * from every other corner of it, each forking back in a chevron and running on as two parallel lines to the rim, and a shallow
 * point between each pair.
 */
export const itowaMitsuwariIgetaBuild = (c: Builder, reach: number): void => {
  const innerRadius = Math.round(0.23 * reach * 2) / 2;
  c.precision(3);
  c.stepRound(innerRadius);
  const at = (x: number, y: number): V => [x * reach, y * reach];
  const line = (a: V, b: V): Region => thickSeg(a, b, 2);
  // Every slanted arm leans 30 degrees from level, so the turned copies fall on the same few parallel sets.
  const slope = Math.tan(30 * DEG);
  const fork = -0.69 + 0.23 * slope;
  const down = [
    line([0, -innerRadius], at(0, -0.69)),
    ...[-0.23, 0.23].flatMap((x) => [line(at(x, fork), at(0, -0.69)), line(at(x, fork), at(x, -1.05))]),
  ];
  const point = [-0.45, 0.45].map((x) => line(at(0, 0.7), at(x, 0.7 + 0.45 * slope)));
  const hexagon: Region = [90, 30, 330, 270, 210, 150].map((angle, i, all) =>
    seg(onCircle([0, 0], innerRadius, angle * DEG), onCircle([0, 0], innerRadius, (all[(i + 1) % 6] as number) * DEG)));
  const cuts = [hexagon, ...[0, 120, 240].flatMap((angle) => turn([...down, ...point], angle))];
  c.fill(PART, toPath(carve([disc([0, 0], reach)], cuts), { k: 1 }), "evenodd");
};
