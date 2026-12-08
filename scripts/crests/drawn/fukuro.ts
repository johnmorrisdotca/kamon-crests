import type { Builder } from "../../construct/builder.ts";
import { carve, circleThrough, disc, mirrored, reversedRun, onCircle, shortArc, thickArc, thickSeg, toPath, DEG, seg, vadd, vsub, vmul } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R, turn } from "../../construct/geo.ts";

const arc = (a: V, b: V, radius: number, hint: V) => shortArc(circleThrough(a, b, radius, hint), a, b);

const seam = (a: V, b: V, radius: number, hint: V, weight: number): Region => {
  const edge = arc(a, b, radius, hint) as Extract<Piece, { t: "A" }>;
  return thickArc(edge.c, edge.r, weight, edge.a0, edge.a1);
};

const reflectedSide = (side: Region): Region => reversedRun(side.map(mirrored));

/** The bag in frame 32 L2 C1, mirrored about the upright centre pleat. */
export const fukuroBuild = (c: Builder): void => {
  const ropeCentre: V = [0, 246];
  const crownEdge = { c: ropeCentre, r: 232 };
  const pouchEdge = { c: ropeCentre, r: 246 };
  const mouth: V = onCircle(crownEdge.c, crownEdge.r, -77 * DEG);
  const neck: V = onCircle(pouchEdge.c, pouchEdge.r, -77 * DEG);

  const crownRight: Region = [
    arc([0, 91], [14, 85], 18, [2, 73]),
    arc([14, 85], [35, 82], 16, [26, 73]),
    arc([35, 82], [53, 79], 13, [45, 74]),
    arc([53, 79], [65, 67], 22, [51, 66]),
    arc([65, 67], [77, 52], 22, [58, 49]),
    arc([77, 52], [84, 40], 23, [62, 35]),
    arc([84, 40], [90, 22], 24, [66, 24]),
    arc([90, 22], mouth, 29, [71, 1]),
    shortArc(crownEdge, mouth, [0, 14]),
  ];
  const pouchRight: Region = [
    shortArc(pouchEdge, [0, 0], neck),
    arc(neck, [79, -16], 67, [41, -47]),
    arc([79, -16], [92, -42], 38, [54, -45]),
    arc([92, -42], [75, -64], 27, [65, -41]),
    arc([75, -64], [48, -61], 34, [65, -32]),
    arc([48, -61], [28, -85], 47, [9, -34]),
    arc([28, -85], [0, -91], 57, [0, -34]),
  ];
  const upperRight = [
    seam([16, 12], [38, 54], 54, [69, 16], 1.55),
    seam([33, 16], [56, 43], 38, [69, 10], 1.55),
    thickArc([46, 77], 5.6, 1.55, 45 * DEG, 330 * DEG),
  ];
  const lowerRight = [
    seam([12, 1], [21, -46], 69, [-45, -34], 1.55),
    seam([28, 2], [46, -24], 43, [70, 9], 1.55),
    seam([46, -24], [62, -48], 46, [16, -53], 1.55),
    disc([46, -24], 0.775),
    seam([48, -61], [55, -43], 28, [29, -42], 1.55),
  ];
  const withMirror = (regions: Region[]): Region[] => [...regions, ...regions.map((run) => run.map(mirrored))];
  const crown = [...crownRight, ...reflectedSide(crownRight)];
  const pouch = [...pouchRight, ...reflectedSide(pouchRight)];
  const band = thickArc(ropeCentre, 239, 8, -106 * DEG, -74 * DEG);
  const slit = thickArc(ropeCentre, 239, 1.6, -108 * DEG, -72 * DEG);
  const loops = [
    ...bowLoop([63, 30], [67, -2], 17),
    ...bowLoop([71, 15], [85, -13], 16.5),
  ];
  const loopCuts = [
    bowLens(...stretched([63, 30], [67, -2], 1.55), 17 + 1.55),
    bowLens(...stretched([71, 15], [85, -13], 1.55), 16.5 + 1.55),
  ];
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill("bag", toPath(carve([crown], [thickSeg([0, 13], [0, 72], 1.55), ...withMirror(upperRight), ...withMirror(loopCuts)]).map(reversedRun), { k: 1 }), "evenodd");
    c.fill("bag", toPath(carve([pouch], [...withMirror(lowerRight), ...withMirror(loopCuts)]).map(reversedRun), { k: 1 }), "evenodd");
    c.fill("bag", toPath(carve([band], [slit]).map(reversedRun), { k: 1 }), "evenodd");
    for (const [outer, inner] of [[loops[0], loops[1]], [loops[2], loops[3]]]) {
      c.fill("bag", toPath([outer, inner], { k: 1 }), "evenodd");
      c.fill("bag", toPath([reflectedSide(outer), reflectedSide(inner)], { k: 1 }), "evenodd");
    }
  });
};

const pairedBag = (c: Builder, placement: Placing): void => {
  const flapLeft: Region = [
    arc([-24, 47], [-63, 45], 62, [-42, -11]),
    arc([-63, 45], [-69, 49], 8, [-62, 47]),
    arc([-69, 49], [-48, 68], 58, [-29, 29]),
    arc([-48, 68], [-34, 69], 16, [-41, 56]),
    arc([-34, 69], [-22, 79], 15, [-21, 64]),
    arc([-22, 79], [-10, 77], 12, [-15, 69]),
    arc([-10, 77], [0, 84], 12, [-1, 74]),
  ];
  const flap = [...flapLeft, ...reflectedSide(flapLeft), arc([24, 47], [-24, 47], 150, [0, 194])];
  const pouchLeft: Region = [
    arc([-24, 42], [-43, 26], 48, [-5, -2]),
    arc([-43, 26], [-37, 13], 17, [-28, 28]),
    arc([-37, 13], [-19, 4], 41, [-14, 35]),
    arc([-19, 4], [0, 2], 49, [-6, 46]),
  ];
  const pouch = [...pouchLeft, ...reflectedSide(pouchLeft), arc([24, 42], [-24, 42], 136, [0, 174])];
  const mouthFold = seam([-26, 66], [-14, 50], 29, [-40, 42], 1.8);
  const innerPleat = seam([-9, 38], [-14, 19], 51, [34, 15], 1.9);
  const outerPleat = seam([-16, 39], [-27, 21], 52, [25, 4], 1.9);
  const binding = thickSeg([-25, 43.8], [25, 43.8], 5.6);
  const bindingWhite = thickSeg([-22, 43.8], [22, 43.8], 1.2);
  const sideLoop = seam([-27, 48], [-38, 31], 14, [-25, 34], 2.4);
  const cord = seam([-44, 48], [-61, 20], 63, [-13, 10], 2.2);
  const knot: Region = [
    arc([-62, 14], [-69, 10], 6.5, [-63, 8]),
    arc([-69, 10], [-70, 3], 6.5, [-65, 5]),
    arc([-70, 3], [-62, 5], 6.5, [-66, 8]),
    arc([-62, 5], [-62, 14], 7.2, [-67, 10]),
  ];
  const strings = [sideLoop, cord, knot, disc([-61, 17], 1.9)];

  c.group(() => {
    c.fill("bag", toPath([...strings, ...strings.map((part) => part.map(mirrored))], placement));
    c.fill("bag", toPath([flap, mouthFold, mouthFold.map(mirrored), thickSeg([0, 66], [0, 51], 1.8),
      disc([-27, 72], 2.25), disc([27, 72], 2.25)], placement), "evenodd");
    c.fill("bag", toPath([pouch, innerPleat, innerPleat.map(mirrored), outerPleat, outerPleat.map(mirrored),
      thickSeg([0, 37], [0, 19], 1.9)], placement), "evenodd");
    c.fill("bag", toPath([binding, bindingWhite], placement), "evenodd");
  });
};

/** How far the paired bags reach from the centre: the far side of the flap's shoulder arc. */
export const PAIRED_BAG_REACH = Math.hypot(...circleThrough([-69, 49], [-48, 68], 58, [-29, 29]).c) + 58;

export const futatsuFukuroBuild = (c: Builder, k: number): void => {
  pairedBag(c, { k });
  pairedBag(c, { k, turn: 180 });
};

export const hosowaNiFutatsuFukuroBuild = (c: Builder): void => {
  c.ring("ring-thin");
  futatsuFukuroBuild(c, 1);
};

const angularPouch = (points: V[]): Region => points.map((point, index) => seg(point, points[(index + 1) % points.length]));

const bowLens = (a: V, b: V, radius: number): Region => {
  const [x, y] = vmul(vadd(a, b), 0.5);

  return [arc(a, b, radius, [x, y - 90]), arc(b, a, radius, [x, y + 90])];
};

const stretched = (a: V, b: V, by: number): [V, V] => {
  const along = vmul(vsub(b, a), by / Math.hypot(b[0] - a[0], b[1] - a[1]));

  return [vsub(a, along), vadd(b, along)];
};

const bowLoop = (a: V, b: V, radius: number): Region[] => {
  const inset = vmul(vsub(b, a), 0.12);

  return [bowLens(a, b, radius), bowLens(vadd(a, inset), vsub(b, inset), 0.79 * radius)];
};

const stitchedMarks = (at: V, angle: number): Region[] => {
  const from = (point: V): V => vadd(at, turn(point, angle / DEG, [0, 0]));
  const stitch = (a: V, b: V, w: number): Region => thickSeg(from(a), from(b), w);

  return [
    stitch([-4, -2], [4.8, 1], 1.65),
    stitch([-0.5, 0.2], [-2.3, 5.7], 1.6),
    stitch([1.7, 0.6], [3.1, -4.9], 1.6),
  ];
};

export const itowaNiKakuFukuroBuild = (c: Builder): void => {
  c.ring("ring-thread");
  const bagOutline = angularPouch([[-78, 24], [-57, 42], [-12, 61], [6, 61], [74, 35], [77, -38], [12, -66], [-14, -67], [-75, -46]]);
  const bow = [
    ...bowLoop([-5, 15], [-49, 25], 38),
    ...bowLoop([-6, 14], [-47, 2], 38),
    ...bowLoop([6, 16], [50, 31], 41),
    ...bowLoop([8, 14], [45, 10], 32),
    seam([-9, 11], [9, 23], 18, [5, 5], 2.9),
    seam([-8, 20], [10, 10], 18, [0, 27], 3),
    seam([-5, 26], [-13, 53], 57, [-60, 37], 3.0),
  ];
  const marks: { at: V; angle: number }[] = [
    { at: [-36, 46], angle: -0.36 }, { at: [-67, 18], angle: 0.22 },
    { at: [-65, -19], angle: -0.41 }, { at: [-63, -40], angle: 0.52 },
    { at: [-43, -39], angle: -0.17 }, { at: [-27, -8], angle: 0.42 },
    { at: [-14, -51], angle: -0.37 }, { at: [9, -51], angle: 0.67 },
    { at: [11, -24], angle: 0.26 }, { at: [36, -18], angle: -0.13 },
    { at: [44, -2], angle: 0.58 }, { at: [62, 14], angle: 0.24 },
    { at: [62, -35], angle: 0.31 }, { at: [17, 43], angle: -0.04 },
    { at: [31, 44], angle: 0.49 },
  ];
  const stitches = marks.flatMap(({ at, angle }) => stitchedMarks(at, angle));

  c.fill("bag", toPath([bagOutline, ...bow, ...stitches], { k: 0.97 }), "evenodd");
};
