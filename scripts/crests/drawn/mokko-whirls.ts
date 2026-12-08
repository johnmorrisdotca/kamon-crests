import type { Builder } from "../../construct/builder.ts";
import { angleOf, arcA, arcTo, bowedArc, carve, carveWhere, circleThrough, DEG, disc, inside, mirrored, onCircle, pieceEnd, pieceStart, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const CENTRE: V = [0, 0];
const fifths = [0, 72, 144, 216, 288];

const gapAlong = (piece: Piece, width: number): Region =>
  piece.t === "A" ? thickArc(piece.c, piece.r, width, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, width);

/** Frame 28 R r1c3: a five-step whirl of broad lobes, curled bands and split petals. */
export const nejiMokkoBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.62;
  const joint = onCircle(CENTRE, 119, 126 * DEG);
  const side: Region = [bowedArc(joint, [-64, 72], 2), bowedArc([-64, 72], [-46, 53], 2)];
  const nextSide = side.map((piece) => rotated(piece, -72 * DEG));
  const lobe: Region = [
    bowedArc(joint, pieceStart(nextSide[0]), 58),
    ...nextSide,
    seg(pieceEnd(nextSide[1]), [-46, 53]),
    ...reversedRun(side),
  ];
  const lobeGaps = [...side, ...nextSide].map((piece) => gapAlong(piece, 3.2));
  const lobes = carve([lobe], [disc(CENTRE, 97), ...lobeGaps]).map(reversedRun);
  for (const turn of fifths) c.fill("quince-lobes", toPath(lobes, { k, turn }));

  const outer = { c: CENTRE, r: 93 };
  const inner = { c: CENTRE, r: 84 };
  const tail = 131 * DEG;
  const curl = 69 * DEG;
  const band: Region = [
    arcA(CENTRE, outer.r, tail, curl),
    bowedArc(onCircle(outer.c, outer.r, curl), [36, 77], 4),
    bowedArc([36, 77], [22, 74], 4),
    bowedArc([22, 74], onCircle(inner.c, inner.r, curl), 3.5),
    arcA(CENTRE, inner.r, curl, tail),
    bowedArc(onCircle(inner.c, inner.r, tail), onCircle(outer.c, outer.r, tail), -2),
  ];
  for (const turn of fifths) c.fill("quince-lobes", toPath([band], { k, turn }));

  const points: [V, number][] = [
    [[-8, 12], 2], [[-33, 29], 4], [[-45, 40], 5], [[-39, 54], 3], [[-25, 57], 1],
    [[-17, 72], 4], [[-5, 79], 4], [[12, 74], 4], [[17, 61], 1.5],
    [[13, 46], -1], [[12, 30], 1], [[12, 17], 0],
  ];
  const petal = points.map(([point, bow], i) => bowedArc(point, points[(i + 1) % points.length][0], bow));
  const rib = gapAlong(bowedArc([-8, 20], [-11, 49], 5), 4);
  const petals = carve([petal], [rib, disc(CENTRE, 23)]).map(reversedRun);
  for (const turn of fifths) c.fill("karahana", toPath(petals, { k, turn }), "evenodd");
  c.fill("karahana", toPath([reversedRun(disc(CENTRE, 20))], { k }));
};

/** Frame 28 R r4c4: the body is a whirl of five sweeping lobes with curled ends. */
export const maruNiNejiMokkoBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin", 96, 6.2);
  const k = 0.64;
  const shoulder: V = [-61, 74];
  const tip: V = [46, 108];
  const foot: V = [-2, 4];
  const lower = circleThrough(foot, shoulder, 68, [7, 68]);
  const upper = circleThrough(shoulder, tip, 61, [0, 68]);
  const inside = circleThrough(tip, foot, 59, [35, 50]);
  const lobe = [
    arcTo(lower, foot, shoulder, false),
    arcTo(upper, shoulder, tip, false),
    arcTo(inside, tip, foot, true),
  ];
  const start = angleOf(inside.c, tip) - 5 * DEG;
  const end = angleOf(inside.c, foot) + 2 * Math.PI;
  const bandRadius = inside.r - 7.5;
  const band = thickArc(inside.c, bandRadius, 8, start, end);
  const hook = disc(onCircle(inside.c, bandRadius, start), 4);
  const white = disc(CENTRE, 7);
  const ink = [...carve([lobe], [white]), ...carve([band, hook], [white])].map(reversedRun);
  for (const turn of fifths) c.fill("quince-lobes", toPath(ink, { k, turn }), "evenodd");
};

/** Frame 44 L r4c1: the lower edge of the ring crops a single upright quince. */
export const itowaNiNozokiMokkoBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thread", 96, 5.5);
  const k = 0.605;
  const window = disc(CENTRE, 148);
  const flower: V = [0, -126];
  const clip = (regions: Region[], cuts: Region[] = []): Region[] =>
    carveWhere([...regions.flat(), ...cuts.flat(), ...window],
      (point) => inside(window, point) && regions.some((region) => inside(region, point)) && !cuts.some((cut) => inside(cut, point)),
    ).map(reversedRun);

  const crown: V = [0, -21];
  const shoulder: V = [-81, -79];
  const join: V = [-48, -106];
  const left = [
    bowedArc(crown, [-56, -33], -4),
    bowedArc([-56, -33], shoulder, -14),
    bowedArc(shoulder, join, 4),
  ];
  const upper = [...left, seg(join, [-31, -155]), seg([-31, -155], [31, -155]),
    seg([31, -155], [48, -106]), ...reversedRun(left.map(mirrored)),
  ];
  const flank: Region = [
    bowedArc([-138, -90], shoulder, 12), left[2],
    bowedArc(join, [-66, -141], -4), seg([-66, -141], [-138, -141]), seg([-138, -141], [-138, -90]),
  ];
  const crownGap = [gapAlong(left[2], 3.5), gapAlong(mirrored(left[2]), 3.5)];
  const bandSpace = [disc(flower, 45), disc([-52, -131], 29), disc([52, -131], 29)];
  for (const lobe of [upper, flank, flank.map(mirrored)]) {
    c.fill("quince-lobes", toPath(clip([lobe], [...bandSpace, ...crownGap]), { k }), "evenodd");
  }

  const band = thickArc(flower, 39.5, 8, 28 * DEG, 152 * DEG);
  const bandEnds = [28, 152].map((angle) => disc(onCircle(flower, 39.5, angle * DEG), 4));
  const leftBand: V = [-52, -132];
  const leftCurl = [
    thickArc(leftBand, 22, 8, 27 * DEG, 166 * DEG),
    disc(onCircle(leftBand, 22, 27 * DEG), 4),
    disc(onCircle(leftBand, 22, 166 * DEG), 4),
  ];
  c.fill("quince-lobes", toPath(clip([band, ...bandEnds, ...leftCurl, ...leftCurl.map((region) => region.map(mirrored))]), { k }), "evenodd");

  const heart: V = [0, -148];
  const heartSpace = disc(heart, 9);
  const upright = [disc([0, -117], 11), disc([-11, -128], 9), disc([11, -128], 9), disc([0, -136], 14)];
  const side = [disc([-25, -132], 8), disc([-22, -142], 9), disc([-13, -146], 8)];
  for (const petal of [upright, side, side.map((region) => region.map(mirrored))]) {
    c.fill("karahana", toPath(clip(petal, [heartSpace]), { k }), "evenodd");
  }
  c.fill("karahana", toPath(clip([disc(heart, 6.5)]), { k }), "evenodd");
};
