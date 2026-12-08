import type { Builder } from "../../construct/builder.ts";
import { carve, circleThrough, DEG, disc, moved, reversedRun, rotated, seg, shortArc, thickArc, toPath } from "../../construct/compass.ts";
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
