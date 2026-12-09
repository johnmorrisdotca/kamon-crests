import type { Builder } from "../../construct/builder.ts";
import { C0, circle } from "../../construct/geo.ts";
import { bowedArc, carve, DEG, disc, mirrored, onCircle, reversedRun, rotated, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

type Station = [point: V, bow: number];

const halfOutline = (stations: Station[]): Region => {
  const half = stations.slice(0, -1).map(([point, bow], i) => bowedArc(point, stations[i + 1][0], bow));
  return [...half, ...reversedRun(half.map(mirrored))];
};

const vein = (root: V, tip: V, bow: number, width: number): Region => {
  const arc = bowedArc(root, tip, bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(arc.a, arc.b, width);
};

const slitLeaf = (outline: Region, midrib: Region, side: Region[], joint: number): Region[] =>
  carve([outline], [midrib, ...side, ...side.map((run) => run.map(mirrored)), disc([0, 0], joint)]).map(reversedRun);

/** In frame 17 R r1c2 the three oak tips pass over the inner edge of the ring. */
export function maruNiDemitsuKashiwaBuild(c: Builder): void {
  c.precision(3);
  const k = .613;
  const outline = halfOutline([
    [[0, 147], 10], [[28, 124], 9], [[52, 99], 8], [[60, 57], 7],
    [[48, 34], 7], [[26, 22], 1], [[0, 14], 0],
  ]);
  const veins = slitLeaf(outline, vein([0, 17], [0, 126], 0, 4), [
    vein([0, 88], [19, 118], 4, 3.7),
    vein([0, 63], [31, 112], 8, 3.7),
    vein([0, 42], [43, 92], 8, 3.7),
    vein([0, 22], [52, 72], 11, 3.7),
  ], 20);
  const outlineGap = outline.map((piece) => piece.t === "A" ? thickArc(piece.c, piece.r, 5.6, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, 5.6));
  const aboveRing = [outline, ...outlineGap].flatMap((loop) => [0, 120, 240].map((turn) => loop.map((piece) => rotated(piece, -turn * DEG))));
  const band = carve([disc([0, 0], 96 / k)], [disc([0, 0], 81.9 / k), ...aboveRing]);
  c.fill("frame", toPath(band.map(reversedRun), { k }), "evenodd");
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(veins, { k, turn }), "evenodd");
  c.fill("oak", circle(C0, 17 * k));
}

/** The pointed Tosa leaves and thread ring in frame 17 R r1c3. */
export function tsuyoItowaTosaGashiwaBuild(c: Builder): void {
  c.precision(3);
  const k = .64;
  c.ring("ring-thread", 96, 3.2);
  const outline = halfOutline([
    [[0, 137], 3], [[15, 117], 8], [[23, 94], 6], [[30, 72], 4],
    [[29, 50], 6], [[24, 28], 3], [[0, 10], 0],
  ]);
  const veins = slitLeaf(outline, vein([0, 10], [0, 129], 0, 3.5), [
    vein([0, 90], [10, 117], 2, 3.5),
    vein([0, 73], [17, 103], 3, 3.5),
    vein([0, 53], [21, 86], 3, 3.5),
    vein([0, 31], [24, 64], 3, 3.5),
  ], 13);
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(veins, { k, turn }), "evenodd");
  c.fill("oak", circle(C0, 10.5 * k));
}

const measuredOutline = (stations: Station[], at: (p: V) => V): Region => stations.map(([p, bow], i) =>
  bowedArc(at(p), at(stations[(i + 1) % stations.length][0]), bow));

export function chudakiGashiwaBuild(c: Builder): void {
  c.precision(3);
  const at = ([x, y]: V): V => [x - 164, 160 - y];
  const leaf = measuredOutline([
    [[164, 15], 4], [[206, 21], 9], [[242, 53], 3], [[248, 55], 9],
    [[279, 110], 12], [[300, 146], 6], [[293, 188], 9], [[272, 240], 10],
    [[219, 273], 6], [[185, 280], 7], [[178, 236], 7], [[195, 181], 9],
    [[193, 130], 6], [[188, 96], 5], [[183, 58], 3], [[169, 34], 2],
  ], at);
  const veins: [V, V, number][] = [
    [[183, 278], [229, 226], -4], [[229, 226], [245, 157], -4],
    [[245, 157], [237, 98], -4], [[237, 98], [183, 26], -8],
    [[229, 226], [296, 185], -13], [[229, 226], [194, 183], 9],
    [[244, 157], [279, 110], -12], [[244, 157], [193, 130], 7],
    [[236, 99], [243, 51], -11], [[236, 99], [188, 81], 8],
    [[210, 54], [209, 23], -7], [[210, 54], [178, 39], 7],
  ];
  const slits = veins.map(([from, to, bow]) => vein(at(from), at(to), bow, 3.7));
  const ink = carve([leaf], slits).map(reversedRun);
  const front = measuredOutline([
    [[187, 274], 2], [[190, 282], 2], [[160, 300], 4], [[137, 309], 4],
    [[126, 304], 2], [[147, 293], 2],
  ], at);
  const back = front.map(mirrored);
  const gap = front.map((piece) => piece.t === "A" ? thickArc(piece.c, piece.r, 4.3, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, 4.3));
  const k = .62;
  c.fill("oak", toPath(ink, { k }), "evenodd");
  c.fill("oak", toPath(ink.map(reversedRun), { k, mirror: true }), "evenodd");
  c.fill("oak", toPath(carve([back], [front, ...gap]).map(reversedRun), { k }), "evenodd");
  c.fill("oak", toPath([front], { k }));
}

/** The three curled oak leaves in frame 16 L r3c4 turn in exact thirds. */
export function kashiwaTomoeBuild(c: Builder): void {
  c.precision(3);
  const at = ([x, y]: V): V => [x - 170, 158 - y];
  const leaf = measuredOutline([
    [[78, 45], 3], [[118, 14], 8], [[156, 9], -2], [[183, 6], 3],
    [[218, 8], 7], [[244, 17], -4], [[264, 21], 10], [[279, 50], 8],
    [[302, 63], 17], [[311, 110], 8], [[301, 155], 10], [[271, 176], 9],
    [[235, 191], 7], [[212, 186], 3], [[193, 177], 0], [[178, 177], -6],
    [[187, 139], 0], [[181, 96], 7], [[156, 73], 6], [[126, 38], -3],
    [[98, 38], -1],
  ], at);
  const veins: [V, V, number][] = [
    [[192, 155], [250, 137], -9], [[250, 137], [250, 86], -10],
    [[250, 86], [214, 52], -3], [[214, 52], [129, 30], -12],
    [[250, 137], [282, 73], -13], [[250, 137], [218, 113], 7],
    [[250, 92], [235, 28], -16], [[250, 95], [208, 83], 6],
    [[222, 60], [201, 23], -10], [[220, 63], [168, 58], 7],
    [[212, 151], [211, 116], 6], [[215, 152], [297, 101], -24],
    [[198, 42], [166, 21], -6], [[198, 44], [155, 42], 5],
  ];
  const slits = veins.map(([from, to, bow]) => vein(at(from), at(to), bow, 4.2));
  const overlap = leaf.map((piece) => rotated(piece, -120 * DEG));
  const under = overlap.map((piece) => piece.t === "A" ? thickArc(piece.c, piece.r, 5.2, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, 5.2));
  const ink = carve([leaf], [...slits, ...under, overlap, disc([0, 0], 24)]).map(reversedRun);
  const k = .556;
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(ink, { k, turn }), "evenodd");
  c.fill("oak", circle(C0, 21.5 * k));
}

/** Frame 16 L r4c3, with two mirrored curls between each pair of leaves. */
export function yotsuTsuruGashiwaBuild(c: Builder): void {
  c.precision(3);
  const k = .582;
  const half: [V, number][] = [
    [[0, 151], 7], [[22, 132], 5], [[39, 120], 5], [[43, 103], 2],
    [[48, 91], 7], [[43, 72], 6], [[31, 49], 6], [[18, 30], 3], [[0, 18], 0],
  ];
  const leaf = halfOutline(half);
  const veins = [
    vein([0, 86], [15, 127], -3, 3.4),
    vein([0, 66], [26, 119], -6, 3.4),
    vein([0, 48], [32, 100], -7, 3.4),
    vein([0, 32], [37, 84], -8, 3.4),
  ];
  const joint = disc([0, 0], 22);
  const ink = slitLeaf(leaf, thickSeg([0, 20], [0, 132], 3.6), veins, 22);
  const centre: V = [-103, 76];
  const radius = 15;
  const start = -18 * DEG;
  const end = 296 * DEG;
  const entry = onCircle(centre, radius, start);
  const tip = onCircle(centre, radius, end);
  const stem = vein([-21, 13], entry, -3.2, 8);
  const vine = [stem, thickArc(centre, radius, 8, start, end), disc(tip, 4), disc(entry, 4)];
  const paired = vine.map((loop) => loop.map((p) => rotated(mirrored(p), 90 * DEG)));
  const leafClearance = [leaf, ...leaf.map((p) => p.t === "A"
    ? thickArc(p.c, p.r, 4.8, p.a0, p.a1) : thickSeg(p.a, p.b, 4.8))];
  const adjacent = leafClearance.map((loop) => loop.map((p) => rotated(p, 90 * DEG)));
  const curls = carve([...vine, ...paired], [joint, ...leafClearance, ...adjacent]).map(reversedRun);
  for (const turn of [0, 90, 180, 270]) c.fill("oak", toPath([...ink, ...curls], { k, turn }), "evenodd");
  c.fill("oak", circle(C0, 19.5 * k));
}
