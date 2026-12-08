import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, mirrored, seg, thickArc, thickSeg, vlen } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

// 八幡はと, frame 8 R r4c3. Coordinates on the full-resolution print are referred to the doves' upright axis.
const point = ([x, y]: V): V => [x - 155, 151 - y];
const line = (a: V, b: V): Piece => seg(point(a), point(b));
const arc = (a: V, b: V, bow: number): Piece => bowedArc(point(a), point(b), bow);
const polygon = (points: V[]): Region => points.map((p, i) => line(p, points[(i + 1) % points.length]));
const slit = (a: V, b: V, bow: number, width: number): Region => {
  const edge = arc(a, b, bow);
  return edge.t === "A" ? thickArc(edge.c, edge.r, width, edge.a0, edge.a1) : thickSeg(edge.a, edge.b, width);
};

export function hachimanBatoBuild(c: Builder): void {
  const k = 94 / vlen(point([47, 281]));
  const placing = { k };
  const lintel: Region = [
    arc([63, 17], [247, 17], -11),
    arc([247, 17], [218, 41], 6),
    arc([218, 41], [92, 41], 6),
    arc([92, 41], [63, 17], 6),
  ];
  const underside: Region = [arc([91, 39], [219, 39], -4), line([219, 39], [213, 48]), arc([213, 48], [97, 48], 3), line([97, 48], [91, 39])];
  const header: Region = [arc([86, 68], [224, 68], -3), line([224, 68], [224, 79]), arc([224, 79], [86, 79], 3), line([86, 79], [86, 68])];
  const post = polygon([[107, 44], [122, 44], [111, 156], [91, 156]]);
  const plaque = polygon([[141, 48], [169, 48], [169, 67], [141, 67]]);
  const body: Region = [
    arc([155, 184], [137, 178], 2),
    arc([137, 178], [120, 168], -2),
    arc([120, 168], [96, 195], -8),
    arc([96, 195], [72, 203], -2),
    arc([72, 203], [40, 248], -5),
    arc([40, 248], [73, 245], -2),
    arc([73, 245], [47, 281], 2),
    arc([47, 281], [78, 282], -4),
    arc([78, 282], [109, 255], 2),
    arc([109, 255], [131, 246], 3),
    arc([131, 246], [139, 207], 4),
    arc([139, 207], [155, 184], 6),
  ];
  const spots: [V, V, number][] = [
    [[79, 207], [90, 201], 2.6], [[95, 200], [105, 201], 3], [[106, 203], [113, 209], 2.6],
    [[75, 216], [87, 211], 3], [[91, 211], [103, 213], 3.4], [[104, 216], [116, 219], 3.4],
    [[84, 221], [94, 219], 2.5],
  ];
  const wing = slit([115, 218], [72, 245], 11, 3.6);
  const primaries = [[63, 230], [72, 231], [81, 233], [90, 234], [99, 233]].map(([x, y]): Region =>
    slit([x, y], [x - 15, y + 17], 2, 3.5));
  const tail = [[77, 247], [86, 246], [95, 245]].map(([x, y]): Region => slit([x, y], [x - 23, y + 32], 2.3, 3.4));
  const eye = disc(point([123, 183]), 2.3);
  const cuts = [wing, ...primaries, ...tail, eye, ...spots.map(([a, b, bow]): Region => [arc(a, b, bow), arc(b, a, bow)])];
  const feathers = carve([body], cuts);
  const claws = [
    polygon([[107, 253], [128, 246], [133, 249], [119, 252], [124, 256], [118, 258], [113, 255], [104, 258]]),
    polygon([[106, 254], [110, 256], [107, 261], [113, 264], [110, 266], [103, 264]]),
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    fillPart(c, "torii", [plaque, header], placing);
    fillPart(c, "torii", [post, post.map(mirrored)], placing, 2.7 * k);
    fillPart(c, "torii", [underside], placing, 2.7 * k);
    fillPart(c, "torii", [lintel], placing, 2.7 * k);
  }, true));
  for (const mirror of [false, true]) {
    const bird = { ...placing, mirror };
    c.group(() => layerParts(c, () => {
      fillPart(c, "dove", claws, bird);
      fillPart(c, "dove", feathers, bird);
    }, true));
  }
}
