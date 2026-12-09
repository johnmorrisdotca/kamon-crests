import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, carve, circleCircle, circleThrough, disc, lineCircle, mirrored, moved, nearest, reversedRun, seg, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const arc = (from: V, to: V, radius: number, centre: V): Piece =>
  shortArc(circleThrough(from, to, radius, centre), from, to);

const band = (from: V, to: V, radius: number, centre: V, width: number): Region => {
  const curve = arc(from, to, radius, centre) as Extract<Piece, { t: "A" }>;

  return thickArc(curve.c, curve.r, width, Math.min(curve.a0, curve.a1), Math.max(curve.a0, curve.a1));
};

function halves(points: V[]): Region {
  const half = points.slice(0, -1).map((point, i) => seg(point, points[i + 1]));

  return [...half, ...reversedRun(half.map(mirrored))];
}

const wheelLeaf = halves([
  [0, 0], [23, -19], [40, -34], [32, -38], [41, -53],
  [31, -53], [34, -69], [23, -65], [20, -83], [12, -77], [0, -95],
]);
const axialVein = thickSeg([0, -3], [0, -87], 2.4);
const sideVeins = [
  band([0, -19], [31, -43], 56, [-20, -65], 2.1),
  band([0, -31], [28, -55], 47, [-15, -68], 2.0),
  band([0, -42], [23, -63], 40, [-13, -76], 1.85),
  band([0, -54], [17, -71], 35, [-14, -77], 1.8),
  band([0, -64], [12, -78], 30, [-13, -80], 1.7),
];
const leafInk = carve([wheelLeaf], [axialVein, ...sideVeins, ...sideVeins.map((band) => band.map(mirrored))]);

const flower = halves([
  [0, 88], [5, 80], [9, 83], [6, 75], [13, 77], [7, 70], [0, 66],
]);
const twig = carve([
  thickSeg([0, 5], [0, 70], 3.15),
  thickSeg([0, 52], [-13.5, 73], 2.8),
  thickSeg([0, 52], [13.5, 73], 2.8),
  flower,
  flower.map((piece) => moved(piece, [-14, -12])),
  flower.map((piece) => moved(piece, [14, -12])),
], []);

function rotatePoint(point: V, turn: number): V {
  const angle = turn * DEG;
  const [x, y] = point;

  return [x * Math.cos(angle) + y * Math.sin(angle), -x * Math.sin(angle) + y * Math.cos(angle)];
}

export function kiriGurumaBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(6, 0, R);
  for (const turn of [0, 120, 240]) {
    c.group(() => {
      c.fill("paulownia", toPath(leafInk, { k: 0.92, at: rotatePoint([0, 7], turn), turn: turn + 180 }), "evenodd");
      c.fill("paulownia", toPath(twig, { k: 0.92, at: rotatePoint([0, 9], turn + 60), turn: turn + 60 }), "evenodd");
    });
  }
  c.fill("paulownia", toPath([disc([0, 0], 13.9)], { k: 1 }));
}

/** 桐の花車, from frame 38, left page, row 1, column 2. One leaf and inward spike make one spoke. */
export function kiriNoHanaGurumaBuild(c: Builder): void {
  const join = (a: Circle, b: Circle, near: V) => nearest(circleCircle(a.c, a.r, b.c, b.r), near);
  const upright = (circle: Circle, x: number, y: number) =>
    nearest(lineCircle([x, 0], [x, R], circle.c, circle.r), [x, y]);
  const leafCircles: Circle[] = [
    { c: [0, 73], r: 22 }, { c: [16, 74], r: 17 }, { c: [24, 72], r: 15 },
    { c: [15, 84], r: 26 }, { c: [-16, 116], r: 70 },
  ];
  const leafJoins = [
    [0, 95] as V,
    ...([[15, 91], [27, 87], [39, 75], [27, 61]] as V[]).map((near, i) => join(leafCircles[i], leafCircles[i + 1], near)),
    upright(leafCircles[4], 0, 48),
  ];
  const edge = leafCircles.map((circle, i) => shortArc(circle, leafJoins[i], leafJoins[i + 1]));
  const blade = [...edge, ...reversedRun(edge.map(mirrored))];
  const vein = (circle: Circle, from: V, to: V) => thickArc(circle.c, circle.r, 2, angleOf(circle.c, from), angleOf(circle.c, to));
  const veins = [
    vein({ c: [-11, 100], r: 25 }, [0, 78], [11, 89]),
    vein({ c: [-16, 106], r: 42 }, [0, 67], [20, 84]),
    vein({ c: [-14, 108], r: 55 }, [0, 55], [30, 75]),
  ];
  const leaf = carve([blade], [thickSeg([0, 49], [0, 91], 2), ...veins, ...veins.map((vein) => vein.map(mirrored))]);
  const florets = [
    [{ c: [-16, 113], r: 69 }, { c: [-3, 48], r: 19 }, { c: [6, 61], r: 25 }],
    [{ c: [6, 54], r: 20 }, { c: [-5, 35], r: 17 }, { c: [6, 34], r: 10 }],
  ] satisfies Circle[][];
  const right = florets.map(([top, side, heel], i): Region => {
    const start = upright(top, 4, 47 - 13 * i);
    const shoulder = join(top, side, [16 - 4 * i, 52 - 17 * i]);
    const underset = join(side, heel, [13 - 5 * i, 37 - 13 * i]);
    const end = upright(heel, 4, 36 - 12 * i);
    return [shortArc(top, start, shoulder), shortArc(side, shoulder, underset), shortArc(heel, underset, end), seg(end, start)];
  });
  const cap: Circle = { c: [0, 16], r: 6 };
  const heel: Circle = { c: [-4, 20], r: 10 };
  const tip = upright(heel, 0, 11);
  const halfBud = [
    shortArc(cap, [0, 22], join(cap, heel, [6, 18])),
    shortArc(heel, join(cap, heel, [6, 18]), tip),
  ];
  const terminal = [...halfBud, ...reversedRun(halfBud.map(mirrored))];
  const stalk = carve([terminal, thickSeg([0, 18], [0, 49], 4)], []);
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, 60, 120, 180, 240, 300]) {
    c.group(() => layerParts(c, () => {
      fillPart(c, "paulownia", leaf, { k: 1, turn });
      fillPart(c, "paulownia", [...right, ...right.map((floret) => floret.map(mirrored)), ...stalk], { k: 1, turn });
    }, true));
  }
}
