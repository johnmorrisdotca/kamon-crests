import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { carve, circleThrough, DEG, disc, lineCircle, moved, nearest, reversedRun, rotated, seg, shortArc, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const polygon = (corners: V[]): Region => corners.map((corner, i) => seg(corner, corners[(i + 1) % corners.length]));

export const tamazusaBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  const panels = [
    polygon([[-82, -41], [-34, 9], [-18, -17], [-40, -44]]),
    polygon([[-31, 12], [-4, 43], [25, -10], [-16, -14]]),
    polygon([[8, 32], [22, 44], [89, -31], [59, -44], [28, -12]]),
    polygon([[0, 46], [18, 46], [7, 36]]),
  ];
  c.fill("folded-letter", toPath(panels, { k: 1 }));
};

/** The opened letter in frame 32 L2 C3. The sheet and roll part at the bowed fold. */
export const hirakiBumiBuild = (c: Builder): void => {
  const edge = (a: V, b: V, radius: number, hint: V): Piece =>
    shortArc(circleThrough(a, b, radius, hint), a, b);
  const sheet: Region = [
    edge([-69, 50], [-33, 47], 59, [-57, 105]),
    edge([-33, 47], [-8, 52], 52, [-10, 0]),
    edge([-8, 52], [18, 50], 46, [10, 95]),
    edge([18, 50], [39, 54], 56, [18, 104]),
    edge([39, 54], [22, -58], 465, [485, -70]),
    edge([22, -58], [1, -59], 41, [14, -21]),
    edge([1, -59], [-25, -60], 43, [-10, -100]),
    edge([-25, -60], [-49, -56], 37, [-43, -93]),
    edge([-49, -56], [-75, -58], 67, [-64, -123]),
    edge([-75, -58], [-74, 31], 920, [840, -20]),
    edge([-74, 31], [-69, 50], 31, [-44, 32]),
  ];

  const lipLeft: V = [42, 54];
  const lipRight: V = [77, 58];
  const lipUnderside = circleThrough(lipLeft, lipRight, 26, [58, 77]);
  const lip: Region = [
    edge(lipLeft, [44, 58], 3, [45, 55]),
    edge([44, 58], [75, 61], 24, [63, 40]),
    edge([75, 61], lipRight, 3, [74, 58]),
    shortArc(lipUnderside, lipRight, lipLeft),
  ];
  const roll: Region = [
    shortArc(lipUnderside, lipLeft, lipRight),
    edge(lipRight, [67, 11], 290, [350, -24]),
    edge([67, 11], [64, -44], 240, [-170, -29]),
    edge([64, -44], [55, -61], 24, [42, -44]),
    edge([55, -61], [25, -58], 61, [45, -3]),
    edge([25, -58], lipLeft, 465, [485, -70]),
  ];

  const spiralCentre: V = [59, 55];
  const curl: { end: V; radius: number; hint: V }[] = [
    { end: [-12, -1], radius: 18, hint: [2, -13] },
    { end: [10, 0], radius: 16, hint: [0, 11] },
    { end: [-7, 0], radius: 12, hint: [1, -9] },
    { end: [4, -1], radius: 8, hint: [-1, 6] },
  ];
  const points: V[] = [[14, 3], ...curl.map(({ end }) => end)];
  const paperSpiral = curl.map(({ end, radius, hint }, i) => {
    const circle = circleThrough(points[i], end, radius, hint);
    const arc = shortArc(circle, points[i], end);
    if (arc.t !== "A") throw new Error("Expected a paper curl arc.");

    return thickArc(circle.c, radius, 1.55, arc.a0, arc.a1);
  });
  const spiral = [...paperSpiral, ...points.slice(1, -1).map((point) => disc(point, 0.775))]
    .map((loop) => loop.map((piece) => moved(rotated(piece, 3 * DEG), spiralCentre)));
  const faceGap = disc(lipUnderside.c, lipUnderside.r + 1.5);
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill("folded-letter", toPath([sheet], { k: 1 }));
    c.fill("folded-letter", toPath(carve([roll], [faceGap]).map(reversedRun), { k: 1 }));
    c.fill("folded-letter", toPath([lip, ...carve(spiral, []).map(reversedRun)], { k: 1 }), "evenodd");
  });
};

/**
 * 丸に文 (frame 32, left r1c3): a folded letter in a ring. One broad sheet lies behind, with a narrow strip folded out at its right;
 * in front of it, on the left, the sheet is folded over in two leaves, one above the other, with a small turned corner at the
 * upper left and a narrow fold at the foot. The points are in the book's pixels from the middle of its ring, x to the right and
 * y up; the letter is enlarged until its farthest corner meets the white inside the ring.
 */
export const maruNiFumiBuild = (c: Builder): void => {
  const top: V = [-77, 110.5];
  const topRight: V = [31, 130.5];
  const stripTop: V = [73, 79.5];
  const [stripCorner, stripFar]: [V, V] = [[106, 82], [137.8, -23.5]];
  const right: V = [121.5, -66.5];
  const foot: V = [15, -137];
  const [notch, frontFoot]: [V, V] = [[-1.4, -121], [-9.5, -138]];
  const [frontLow, frontSide]: [V, V] = [[-104, -81], [-98, -46]];
  const ear: V = [-106, -35];
  const [leafLow, leafTop]: [V, V] = [[-127, -41.5], [-115.5, 67.5]];
  const knot: V = [-47, 89];
  const meet: V = [3, 3];

  const upperEdge = circleThrough(topRight, stripTop, 183, [-87, -9]);
  const lowerEdge = circleThrough(stripTop, right, 735, [-596, -224]);
  const long = circleThrough(knot, meet, 342, [-314, -124]);
  const fold = circleThrough(ear, meet, 199, [11, -196]);
  const leafSide = circleThrough(leafLow, leafTop, 595, [468, -49]);
  const leafHead = circleThrough(leafTop, knot, 200, [-22, -110]);
  const turned = circleThrough(top, knot, 55, [-32, 142]);
  const stripFoot = nearest(lineCircle(stripFar, [113, -25], lowerEdge.c, lowerEdge.r), [112, -25]);
  const corner = nearest(lineCircle(top, [-92, 78], leafHead.c, leafHead.r), [-92, 78]);
  const part = nearest(lineCircle(frontFoot, notch, long.c, long.r), [23, -69]);
  const earTop = nearest(lineCircle(frontSide, [-93, -30], fold.c, fold.r), [-93, -30]);
  const narrow = circleThrough(part, foot, 140, [-116, -87]);

  const outline: Region = [
    seg(top, topRight), shortArc(upperEdge, topRight, stripTop),
    seg(stripTop, stripCorner), seg(stripCorner, stripFar), seg(stripFar, stripFoot), shortArc(lowerEdge, stripFoot, right),
    seg(right, foot), seg(foot, notch), seg(notch, frontFoot), seg(frontFoot, frontLow), seg(frontLow, frontSide), seg(frontSide, ear), seg(ear, leafLow),
    shortArc(leafSide, leafLow, leafTop), shortArc(leafHead, leafTop, corner), seg(corner, top),
  ];
  const far = Math.hypot(...stripFar);
  const room = c.ring("ring-medium") - RING_GAP;
  const k = room / far;
  const w = 1.6 / k;
  // A fold is a white line beside the edge of the leaf on top, on the side of the leaf beneath: `side` is 1 when that is the far side of
  // an arc's circle or the left of a ruled line, -1 when it is the other. Where a fold ends on the outline it runs on past it by `lead`
  // or `trail`; the small corner's fold starts a little way down, inside the white of the fold it hangs from.
  const white = ([piece, side, lead, trail]: [Piece, number, number, number]): Region => {
    if (piece.t === "A") {
      const turn = Math.sign(piece.a1 - piece.a0) / piece.r;

      return thickArc(piece.c, piece.r + (side * w) / 2, w, piece.a0 - lead * turn, piece.a1 + trail * turn);
    }
    const along = vunit(vsub(piece.b, piece.a));
    const aside: V = [(-along[1] * side * w) / 2, (along[0] * side * w) / 2];

    return thickSeg(vadd(vsub(piece.a, vmul(along, lead)), aside), vadd(vadd(piece.b, vmul(along, trail)), aside), w);
  };
  const [out, on] = [2 * w, w / 2];
  const folds: [Piece, number, number, number][] = [
    [shortArc(turned, top, knot), -1, out, on], [shortArc(leafHead, corner, knot), 1, out, 0], [shortArc(long, knot, part), 1, 0, 0], [shortArc(narrow, part, foot), 1, 0, out],
    [seg(part, frontFoot), 1, 0, out], [shortArc(fold, ear, meet), -1, out, on], [seg(earTop, frontSide), -1, -w, out], [shortArc(lowerEdge, stripTop, stripFoot), 1, out, out],
  ];
  c.precision(3);
  c.fill("folded-letter", toPath(carve([outline], folds.map(white)), { k }));
};
