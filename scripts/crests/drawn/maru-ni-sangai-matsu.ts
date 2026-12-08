// 丸に三がい松, from frame 30, left page, fourth row, second column from the right.
// Measurements are in the cell's pixels, about the centre of its framing circle.
import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { bowedArc, carveWhere, inside, lineCircle, mirrored, nearest, reversedRun, shortArc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const AXIS = 176;
const at = ([x, y]: V): V => [x - AXIS, 165 - y];
type Station = [x: number, y: number, bow?: number];

/** A measured half-profile and its mirror, starting on the axis. */
const profile = (stations: Station[]): Region => {
  const half = stations.slice(0, -1).map(([x, y, bow], i) => {
    const [nx, ny] = stations[i + 1];
    return bowedArc(at([x, y]), at([nx, ny]), bow ?? 0);
  });

  return [...half, ...reversedRun(half.map(mirrored))];
};

const cut = (from: V, to: V, bow: number, width: number): Region => {
  const arc = bowedArc(at(from), at(to), bow);
  return arc.t === "A" ? thickArc(arc.c, arc.r, width, arc.a0, arc.a1) : thickSeg(arc.a, arc.b, width);
};

const both = (sides: Region[]): Region[] => [...sides, ...sides.map((side) => side.map(mirrored))];

const ink = (shape: Region, white: Region[]): Region[] =>
  carveWhere([...shape, ...white.flat()], (p) => inside(shape, p) && !white.some((slit) => inside(slit, p))).map(reversedRun);

type Crown = {
  edge: Station[];
  branch: { end: V; bow: number; middle: number; top: number };
  needles: [V, V][];
};

// The cell's three crowns have their own shoulders, end lobes and needle fans.
const crowns: Crown[] = [
  {
    edge: [[AXIS, 37], [199, 48, 11], [242, 64, 10], [270, 87, 6], [248, 91, -4], [AXIS, 80]],
    branch: { middle: 65, end: [255, 79], bow: 5, top: 43 },
    needles: [
      [[176, 60], [185, 45]], [[181, 65], [195, 49]], [[192, 66], [204, 53]],
      [[204, 67], [217, 58]], [[215, 69], [231, 61]], [[226, 72], [241, 65]],
      [[237, 75], [251, 71]], [[246, 78], [258, 75]],
    ],
  },
  {
    edge: [[AXIS, 96], [201, 107, 12], [248, 120, 11], [284, 149, 8], [256, 163, -5], [AXIS, 144]],
    branch: { middle: 132, end: [266, 155], bow: 7, top: 103 },
    needles: [
      [[176, 126], [188, 106]], [[181, 132], [198, 110]], [[192, 133], [211, 114]],
      [[203, 134], [224, 117]], [[214, 137], [236, 123]], [[226, 141], [248, 130]],
      [[238, 145], [257, 137]], [[249, 150], [266, 144]], [[260, 153], [275, 150]],
    ],
  },
  {
    edge: [[AXIS, 155], [200, 166, 10], [257, 188, 14], [289, 220, 8], [258, 230, -5], [AXIS, 219]],
    branch: { middle: 207, end: [272, 217], bow: 4, top: 165 },
    needles: [
      [[176, 182], [188, 168]], [[176, 196], [196, 174]], [[183, 207], [205, 179]],
      [[194, 209], [213, 182]], [[205, 209], [225, 187]], [[216, 209], [236, 193]],
      [[227, 210], [245, 199]], [[240, 212], [255, 203]], [[251, 213], [265, 207]],
      [[262, 215], [274, 210]],
    ],
  },
];

const branchEdge = (edge: Station[]): Region[number] => {
  const heel = at([edge[edge.length - 2][0], edge[edge.length - 2][1]]);
  const foot = at([edge[edge.length - 1][0], edge[edge.length - 1][1]]);
  const rise = foot[1] - heel[1];
  const footRadius = (heel[0] ** 2 + rise ** 2) / (2 * rise);
  return shortArc({ c: [0, foot[1] - footRadius], r: footRadius }, heel, foot);
};

const crownInk = ({ edge, branch, needles }: Crown): Region[] => {
  const root: V = [AXIS, branch.middle];
  const outline = profile(edge);
  const top = at([edge[0][0], edge[0][1]]);
  const shoulder = at([edge[1][0], edge[1][1]]);
  const drop = top[1] - shoulder[1];
  const radius = (shoulder[0] ** 2 + drop ** 2) / (2 * drop);
  const cap = shortArc({ c: [0, top[1] - radius], r: radius }, top, shoulder);
  outline[0] = cap;
  outline[outline.length - 1] = reversedRun([mirrored(cap)])[0];
  const base = branchEdge(edge);
  outline[outline.length / 2 - 1] = base;
  outline[outline.length / 2] = reversedRun([mirrored(base)])[0];

  return ink(outline, [
    cut([AXIS, branch.top], [AXIS, branch.middle + 1], 0, 4),
    ...both([
      cut(root, branch.end, branch.bow, 4.5),
      ...needles.map(([a, b]) => cut(a, b, -1.8, 4)),
    ]),
  ]);
};

// Three visible intervals of trunk. The upper two end behind the next crown; the broad foot
// has two round cut-ins and short bark marks above them.
const trunks: { edge: Station[]; marks: [V, V, number][] }[] = [
  {
    edge: [[AXIS, 84, 2], [229, 96, 3], [214, 105], [200, 103, -3], [AXIS, 92]],
    marks: [[[194, 88], [210, 90], -1.6]],
  },
  {
    edge: [[AXIS, 147, 1], [236, 161, 4], [218, 165], [202, 162, -3], [AXIS, 153]],
    marks: [[[196, 152], [211, 158], -3]],
  },
  {
    edge: [[AXIS, 222], [234, 233, 4], [222, 246, 5], [236, 274, 1], [218, 279, -8], [190, 280], [AXIS, 280]],
    marks: [[[192, 227], [207, 234], -2], [[194, 237], [210, 243], -3], [[191, 266], [216, 265], 7]],
  },
];

const crownShapes = crowns.map(crownInk);
const trunkShapes = trunks.map(({ edge, marks }, i) => {
  // The top of this length of trunk stays 3.5 pixels below the overhanging crown, on its own concentric arc.
  const bottom = branchEdge(crowns[i].edge);
  if (bottom.t !== "A") throw new Error("A pine crown's lower edge must be an arc.");

  const gap = 3.5;
  const r = bottom.r - gap;
  const topAt = (x: number, y: number): Station => {
    const point = at([x, y]);
    const [, yOnArc] = nearest(lineCircle(point, [point[0], point[1] + 1], bottom.c, r), point);
    return [x, 165 - yOnArc];
  };
  const [top, corner] = edge;
  const axis = topAt(top[0], top[1]);
  const [x, y] = topAt(corner[0], corner[1]);
  const outside: Station = [x, y, corner[2]];
  const outline = profile([axis, outside, ...edge.slice(2)]);
  const arc = shortArc({ c: bottom.c, r }, at([axis[0], axis[1]]), at([outside[0], outside[1]]));
  outline[0] = arc;
  outline[outline.length - 1] = reversedRun([mirrored(arc)])[0];

  return ink(outline, both(marks.map(([a, b, bow]) => cut(a, b, bow, 4))));
});

/** The outer shoulder of the upper crown is farthest from the centre (130.054 print pixels). */
const REACH = 130.054;

export const maruNiSangaiMatsuBuild = (c: Builder): void => {
  c.precision(3);
  const inner = c.ring("ring-medium");
  const placing = { k: (inner - RING_GAP) / REACH };
  crownShapes.forEach((crown, i) => {
    c.fill("pine", toPath(crown, placing), "evenodd");
    c.fill("pine", toPath(trunkShapes[i], placing), "evenodd");
  });
};
