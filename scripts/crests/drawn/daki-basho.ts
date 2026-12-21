// たきはせを, frame 8, right page, second row, second cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carveWhere, inside, pieceEnd, pieceStart, reversedRun, seg, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

// Crop pixels, the crop's corner at (3030, 605) of the full-size frame.
const K = 0.58;
const at = ([x, y]: V): V => [x - 179, 191 - y];

/** A pen line through measured points: each is reached by the one arc, or the straight line, that leaves the last point along the pen's heading. */
const penLine = (start: V, towards: V, points: V[]): Piece[] => {
  let p = at(start);
  let t = vunit(vsub(at(towards), p));

  return points.map((point) => {
    const q = at(point);
    const d = vsub(q, p);
    const u = vunit(d);
    const off = d[1] * t[0] - d[0] * t[1];
    const r = Math.abs(off) < 1e-9 ? 0 : (d[0] * d[0] + d[1] * d[1]) / (2 * off);
    const piece = r === 0 ? seg(p, q) : arcTo({ c: [p[0] - t[1] * r, p[1] + t[0] * r], r: Math.abs(r) }, p, q, r > 0);
    const along = t[0] * u[0] + t[1] * u[1];
    t = [2 * along * u[0] - t[0], 2 * along * u[1] - t[1]];
    p = q;

    return piece;
  });
};

const beside = (p: Piece, d: number): Piece => {
  if (p.t === "A") return { ...p, r: p.r + (p.a1 > p.a0 ? -d : d) };
  const u = vunit(vsub(p.b, p.a));
  const n: V = [-u[1] * d, u[0] * d];

  return seg(vadd(p.a, n), vadd(p.b, n));
};

/** The pen line inked `w` wide, its ends cut square. */
const inked = (line: Piece[], w: number): Region => {
  const left = line.map((p) => beside(p, w / 2));
  const right = reversedRun(line.map((p) => beside(p, -w / 2)));

  return [...left, seg(pieceEnd(left[left.length - 1]), pieceStart(right[0])), ...right, seg(pieceEnd(right[right.length - 1]), pieceStart(left[0]))];
};

type Corner = { a: V; via?: V };
/** A closed outline through measured points: an edge with `via` bows through that point. */
const outline = (corners: Corner[]): Region =>
  corners.map(({ a, via }, i) => {
    const b = corners[(i + 1) % corners.length].a;
    if (via === undefined) return seg(at(a), at(b));
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];

    return bowedArc(at(a), at(b), (dy * (via[0] - a[0]) - dx * (via[1] - a[1])) / Math.hypot(dx, dy));
  });
const corner = (a: V | [V, V]): Corner => (typeof a[0] === "number" ? { a: a as V } : { a: (a as [V, V])[0], via: (a as [V, V])[1] });

/** A block of the blade: its outline, and its rib lines counted from one end line to the other, with the lines measured in between. */
interface Block {
  outside: boolean;
  edge: Region;
  ribs: [index: number, midrib: V, far: V][];
}
const block = (outside: boolean, points: (V | [V, V])[], ribs: Block["ribs"]): Block => ({ outside, edge: outline(points.map(corner)), ribs });

const RIB = 3;
/** The white lines between a block's strips: equal steps between the measured lines, the two end lines left as the block's own edges. */
const ribCuts = ({ ribs }: Block): Region[] =>
  ribs.slice(1).flatMap(([to, p1, q1], k) => {
    const [from, p0, q0] = ribs[k];

    return Array.from({ length: to - from - (k === ribs.length - 2 ? 1 : 0) }, (_, j) => {
      const s = (j + 1) / (to - from);
      const p = at([p0[0] + (p1[0] - p0[0]) * s, p0[1] + (p1[1] - p0[1]) * s]);
      const q = at([q0[0] + (q1[0] - q0[0]) * s, q0[1] + (q1[1] - q0[1]) * s]);
      const u = vmul(vunit(vsub(q, p)), 30);

      return thickSeg(vsub(p, u), vadd(q, u), RIB);
    });
  });

/** A midrib: one printed line from the leaf's tip, opening into a ribbon of two lines that runs to the foot. */
const midrib = (tip: V, towards: V, points: V[], opens: number, far: number): { paper: Region[]; ink: Region[]; outer: Region } => {
  const line = penLine(tip, towards, points);
  const first = line[0] as Extract<Piece, { t: "A" }>;
  const split = first.a0 + (first.a1 - first.a0) * opens;
  const ribbon = [{ ...first, a0: split }, ...line.slice(1)];
  const start = pieceStart(ribbon[0]);
  const across = vunit(vsub(pieceStart(beside(ribbon[0], 1)), start));
  const back: V = [-across[1], across[0]];
  const point = (up: number, side: number): V => vadd(vadd(start, vmul(back, up)), vmul(across, side));
  const end = pieceEnd(line[line.length - 1]);
  const top = pieceStart(line[0]);

  return {
    paper: [inked([{ ...first, a1: split }], RIB), inked(ribbon, 14), [seg(point(0, 7), point(10, 1.5)), seg(point(10, 1.5), point(10, -1.5)), seg(point(10, -1.5), point(0, -7)), seg(point(0, -7), point(0, 7))]],
    ink: [inked(ribbon, 8), [seg(point(0, 4), point(11, 0)), seg(point(11, 0), point(0, -4)), seg(point(0, -4), point(0, 4))]],
    // Everything on the outer side of the midrib: the line itself, closed far outside the leaf.
    outer: [...line, seg(end, [end[0], end[1] - 300]), seg([end[0], end[1] - 300], [far, end[1] - 300]), seg([far, end[1] - 300], [far, top[1] + 300]), seg([far, top[1] + 300], [top[0], top[1] + 300]), seg([top[0], top[1] + 300], top)],
  };
};

export function dakiBashoBuild(c: Builder): void {
  c.precision(3);
  const left = midrib([188, 46], [151, 61.2], [[99, 130], [90, 230], [135, 302], [212, 342]], 0.8, -400);
  const right = midrib([190, 46], [224.7, 65.9], [[257, 140], [246.5, 240], [190, 311], [128, 336]], 0.9, 400);

  const leftBlocks = [
    block(true, [[[81, 68], [128, 45.5]], [188, 39], [190, 52], [150, 82], [112, 118], [100, 126]], [[0, [98, 120], [81, 68]], [5, [133, 80], [131, 46]], [12, [187, 47], [188, 39]]]),
    block(true, [[[55, 94], [33, 128]], [22, 171], [50, 184], [98, 192], [104, 132]], [[0, [92, 123], [55, 94]], [6, [86, 190.5], [22, 171]]]),
    block(true, [[[19, 193], [23, 222]], [31, 251], [100, 271], [108, 273.3], [104, 230], [100, 197]], [[0, [90, 196.5], [19, 193]], [5, [100, 271], [31, 251]]]),
    block(true, [[45, 273], [108, 275], [122, 279], [164, 318], [152, 324], [[97, 324], [67, 303]]], [[0, [108, 275], [45, 273]], [5, [152, 323], [97, 324.6]]]),
    block(false, [[188, 52], [172, 76], [168, 96], [151, 141], [97, 151], [84, 153], [88, 128], [108, 96], [138, 66], [186, 42]], [[0, [184, 48], [188, 52]], [5, [113, 106], [167, 98]], [11, [97, 151], [151, 141]]]),
    block(false, [[[151, 141], [146, 190]], [150, 240], [169, 281], [180, 315], [160, 332], [128, 305], [94, 268], [84, 220], [82, 180], [84, 153]], [[0, [97, 151], [151, 141]], [5, [91, 203], [147, 190]], [10, [104, 272], [150, 240]], [18, [164, 326], [181, 308]]]),
  ];
  const rightBlocks = [
    block(true, [[[188, 39], [250, 55]], [294, 88], [283.6, 125.3], [260.6, 137.3], [248, 142], [232, 96], [205, 66], [188, 52]], [[0, [190, 47], [188, 39]], [6, [247, 104], [250, 56]], [10, [283.6, 125.3], [294, 88]]]),
    block(true, [[262, 140], [311, 115], [[318, 117], [331, 150]], [336, 190], [262, 221], [250, 224], [248, 142]], [[0, [262, 140], [311, 115]], [6, [262, 221], [336, 190]]]),
    block(true, [[258, 227], [[334, 219], [326, 260]], [299, 292.5], [220, 283], [210, 281.9], [240, 229]], [[0, [258, 227], [334, 219]], [7, [220, 283], [299, 292.5]]]),
    block(true, [[[297, 294], [281, 311]], [254, 326], [176, 311.9], [203, 291.8]], [[0, [212, 292], [297, 294]], [3, [196, 315.5], [254, 326]]]),
    block(false, [[188, 52], [197, 70], [203, 95], [210, 130], [212, 152], [256, 168], [266, 171.6], [266, 130], [246, 84], [210, 54], [192, 42]], [[0, [192, 47], [189, 52]], [5, [246, 118], [204, 100]], [11, [256, 168], [212, 152]]]),
    block(false, [[212, 152], [211.5, 205], [207, 226], [203, 240], [169, 281], [182.5, 322.6], [215, 305], [245, 262], [266, 225], [270, 190], [266, 171.6]], [[0, [256, 168], [212, 152]], [4, [257, 220], [211.5, 197]], [8, [236, 262], [203, 240]], [16, [180, 315], [169, 281]]]),
  ];
  // Lines the print draws between two blocks that share an edge.
  const shared = ([[[93, 151.7], [156.9, 139.9]], [[206.4, 150], [258, 168.7]], [[166.5, 273.4], [181, 318]]] as [V, V][]).map(([a, b]) => thickSeg(at(a), at(b), RIB));

  const paper = [...left.paper, ...right.paper, ...shared];
  const blades = (blocks: Block[], outer: Region): Region[] => {
    const cut = blocks.map((one) => ({ ...one, cuts: ribCuts(one) }));

    return carveWhere(
      [...cut.flatMap((one) => [...one.edge, ...one.cuts.flat()]), ...paper.flat(), ...outer],
      (p) => !paper.some((white) => inside(white, p)) && cut.some((one) => inside(one.edge, p) && inside(outer, p) === one.outside && !one.cuts.some((rib) => inside(rib, p))),
    );
  };
  const fill = (loops: Region[]): void => c.fill("basho-leaf", toPath(loops.map(reversedRun), { k: K }), "evenodd");

  // The right leaf lies over the left at the foot: its midrib is whole, and the left one passes under it.
  fill(blades(leftBlocks, left.outer));
  fill(blades(rightBlocks, right.outer));
  fill(carveWhere([...left.ink.flat(), ...right.paper.flat()], (p) => left.ink.some((band) => inside(band, p)) && !right.paper.some((white) => inside(white, p))));
  fill(carveWhere(right.ink.flat(), (p) => right.ink.some((band) => inside(band, p))));
}
