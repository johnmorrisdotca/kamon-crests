// たてまもり (tate mamori), read from its own cell in the 1892 crest book (frame 32, right page, first row, first column from
// the right): two upright scrolls on spindles, held by a band with a four-eyed lozenge on each scroll and an oval between
// them, on a thin flattened ring. A hooked band with a forked tail goes over the top, a band curls to a round head on the
// left, a scalloped leaf spreads from the band's right end and a stem below parts into two pointed lobes. The cell is drawn
// by hand and in outline, and it fills its square to the corners; the points are in the cell's units from its middle, and
// the page takes them at 0.93 so that the lower corners stay on the layout circle.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, disc, onCircle, onPage, pieceEnd, reversedRun, seg, thickArc, thickSeg, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const motif = "gion-amulet";
const DEG = Math.PI / 180;
/** The cell's units to the page's. */
const K = 0.93;
/** Every white line, on the page, and the same width in the cell's units. */
const GAP = 2.5;
const LINE = GAP / K;
/** The thin ring's width. */
const CORD = 2.4;
/** The scrolls: the upright through each one's middle, and their width. */
const SCROLLS = [-21.5, 27.5];
const HALF = 9.75;
/** The band across the scrolls. */
const BAND_TOP = 5.5;
const BAND_FOOT = -19.5;
const BAND_MID = (BAND_TOP + BAND_FOOT) / 2;

/** The circle through three points. */
const through3 = (a: V, b: V, c: V): Circle => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const s = (p: V): number => p[0] * p[0] + p[1] * p[1];
  const centre: V = [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d];

  return { c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) };
};
/** The arc from one point through a second to a third. */
const via = (a: V, m: V, b: V): Piece => arcTo(through3(a, m, b), a, b, (m[0] - a[0]) * (b[1] - m[1]) - (m[1] - a[1]) * (b[0] - m[0]) > 0);
/** The arc that leaves a point in a given direction and reaches another. */
const leaving = (from: V, way: V, to: V): Piece => {
  const left: V = [-way[1], way[0]];
  const d = vsub(to, from);
  const across = d[0] * left[0] + d[1] * left[1];
  if (Math.abs(across) < 1e-6) return seg(from, to);
  const radius = (d[0] * d[0] + d[1] * d[1]) / (2 * across);

  return arcTo({ c: vadd(from, vmul(left, radius)), r: Math.abs(radius) }, from, to, radius > 0);
};
/** The arc that goes on from the end of a piece without a bend and reaches a point. */
const goingOn = (before: Piece, to: V): Piece =>
  leaving(pieceEnd(before), before.t === "L" ? vunit(vsub(before.b, before.a)) : vmul([-Math.sin(before.a1), Math.cos(before.a1)], before.a1 > before.a0 ? 1 : -1), to);
/** A curve of the print: its first piece, then an arc to each point after it, each leaving the piece before without a bend. */
const line = (first: Piece, ...ends: V[]): Piece[] => ends.reduce((pieces, end) => [...pieces, goingOn(pieces[pieces.length - 1], end)], [first]);

const band = (pieces: Piece[], width: number): Region[] => pieces.map((piece) => (piece.t === "L" ? thickSeg(piece.a, piece.b, width) : thickArc(piece.c, piece.r, width, piece.a0, piece.a1)));
const at = (circle: Circle, degrees: number): V => onCircle(circle.c, circle.r, degrees * DEG);
const sweep = (circle: Circle, from: number, to: number): Piece => arcTo(circle, at(circle, from), at(circle, to), to > from);

// The leaf on the right: up its inner edge to the tip, down the scalloped edge, and back up from its foot.
const leafInner = line(via([55.5, 6], [61, 14], [67, 24]), [71, 35], [73, 48], [72, 60], [70.5, 66.5]);
const leafEdge: Piece[] = [
  via([70.5, 66.5], [78, 60], [81.5, 46]),
  via([81.5, 46], [90, 35], [91, 16]),
  via([91, 16], [93.5, 8], [92.5, 0]),
  via([92.5, 0], [95.5, -15], [90.5, -35]),
  via([90.5, -35], [88.5, -47], [81, -59]),
  via([81, -59], [75.5, -71], [64, -81.5]),
];
const leafFoot = line(via([64, -81.5], [66, -70], [64, -55]), [61, -40], [57, -28], [53, -21]);
const leaf: Region = [...leafInner, ...leafEdge, ...leafFoot, seg([53, -21], [55.5, 6])];
const veins: Piece[] = [via([60, -2], [70, 7], [78, 23]), seg([60, -9], [86, -9]), via([60, -15], [70, -25], [74.5, -43])];
const dots = [disc([85.5, 17.5], 2.3), thickSeg([85.5, 17.5], [92.5, 16], LINE), disc([85, -37], 2.3), thickSeg([85, -37], [92, -34.5], LINE)];

// The stem below the band and its two lobes, with the narrow opening where they part.
const leftLobeTop = [seg([-6, -17], [-6, -44]), ...line(leaving([-6, -44], [0, -1], [-9.5, -55]), [-18, -65], [-30, -72], [-45, -76.5], [-60, -78], [-71, -75.5])];
const leftLobeFoot = [via([-71, -75.5], [-55, -88], [-36.5, -90.5]), via([-36.5, -90.5], [-20, -95.5], [-4, -87]), via([-4, -87], [-1.8, -81], [-0.5, -75.6])];
const rightLobeTop = [seg([9, -17], [9, -44]), ...line(leaving([9, -44], [0, -1], [12, -57]), [20, -68], [30, -75.5], [42, -82], [52, -84.5], [66.5, -78])];
const rightLobeFoot = [via([64, -81.5], [50, -88.8], [34, -91]), via([34, -91], [18, -96.5], [4.5, -87]), via([4.5, -87], [2.2, -81], [1, -75.6])];
const lobes: Region = [...leftLobeTop, ...leftLobeFoot, seg([-0.5, -75.6], [1, -75.6]), ...reversedRun(rightLobeFoot), via([64, -81.5], [65.4, -79.86], [66.5, -78]), ...reversedRun(rightLobeTop), seg([9, -17], [-6, -17])];
const loop: Region = [via([0.3, -72.5], [-3, -61], [0.3, -48.5]), via([0.3, -48.5], [3.8, -61], [0.3, -72.5])];

// The thin ring behind the scrolls, wider than it is high: a side arc each way, a flatter arc above and one below, the
// lower one cut off at the scrolls. Between the scrolls the upper line is the ring's own upper arc; the lower one is a
// short cord that starts free on the left.
const SIDE_LEFT: Circle = { c: [-15, -7], r: 36 };
const SIDE_RIGHT: Circle = { c: [17, -7], r: 36 };
const OVER: Circle = { c: [1, -19], r: 56 };
const UNDER: Circle = { c: [1, 5], r: 56 };
const JOIN = Math.atan2(3, 4) / DEG;
const ring: Piece[] = [
  sweep(SIDE_LEFT, 180 - JOIN, 180 + JOIN),
  sweep(SIDE_RIGHT, -JOIN, JOIN),
  sweep(OVER, 124, 180 - JOIN),
  sweep(OVER, 70, 98.7),
  sweep(OVER, JOIN, 51),
  sweep(UNDER, 180 + JOIN, 236),
  sweep(UNDER, -51, -JOIN),
  via([-7, 20], [5, 22.2], [19, 19.5]),
];

// The hooked band over the top: a long point and a short one at its tail, then round to the right scroll's shoulder.
const TAIL: V = [-72, 59.5];
const CUT: V = [-17, 79.5];
const SPUR: V = [-27, 54];
const hookOuter = line(via(TAIL, [-45, 80], [-10, 93.5]), [25, 95], [52, 80.5], [65, 58], [62.5, 37], [47, 24], [38, 21.5]);
const hookInner = line(via([36, 33], [43, 40], [46, 52]), [44, 62], [37, 70], [27, 75.5], [13, 76.5], [0, 72.5], [-15, 64], SPUR);
const hook: Region = [...hookOuter, seg([38, 21.5], [36, 33]), ...hookInner, seg(SPUR, CUT), via(CUT, [-38, 68.5], TAIL)];

// The band on the left: out from behind the ring, over and down the side, and in to a round head.
const HEAD: Circle = { c: [-58.5, -45], r: 14.5 };
const curlOuter = line(via([-32.5, 28], [-40, 44], [-55, 53.5]), [-76, 49.5], [-93, 22], [-95.5, -10], [-84, -46], [-65, -57]);
const curlInner = line(via([-70, -36], [-76, -32], [-80, -22]), [-80.5, 0], [-77, 18], [-70, 30], [-61, 36], [-52, 33.5], [-46, 25], [-44, 15]);
const curl: Region = [...curlOuter, seg([-65, -57], HEAD.c), seg(HEAD.c, [-70, -36]), ...curlInner, seg([-44, 15], [-32.5, 28])];

// A scroll: its upper part with the rolled end and the spindle, and its lower part with the stub of the spindle. The
// rolled end is a white line round a pointed oval.
const ROLL_UP = through3([-6.2, 34], [0, 36.3], [6.2, 34]);
const ROLL_DOWN = through3([-6.2, 34], [0, 31], [6.2, 34]);
/** The rolled end's pointed oval, grown or shrunk evenly. */
const roll = (grow: number): Region => {
  const [up, down] = [ROLL_UP.r + grow, ROLL_DOWN.r + grow];
  const y = (up * up - down * down + ROLL_DOWN.c[1] ** 2 - ROLL_UP.c[1] ** 2) / (2 * (ROLL_DOWN.c[1] - ROLL_UP.c[1]));
  const x = Math.sqrt(up * up - (y - ROLL_UP.c[1]) ** 2);

  return [arcTo({ c: ROLL_UP.c, r: up }, [-x, y], [x, y], false), arcTo({ c: ROLL_DOWN.c, r: down }, [x, y], [-x, y], false)];
};
const scrollTop: Region[] = [
  ...carve(
    [[seg([-HALF, BAND_TOP + LINE], [-HALF, 34]), via([-HALF, 34], [0, 40], [HALF, 34]), seg([HALF, 34], [HALF, BAND_TOP + LINE]), seg([HALF, BAND_TOP + LINE], [-HALF, BAND_TOP + LINE])], thickSeg([0, 38], [0, 48.5], 3)],
    [roll(LINE / 2)],
  ),
  roll(-LINE / 2),
];
const scrollFoot: Region[] = carve(
  [[seg([-HALF, BAND_FOOT - LINE], [HALF, BAND_FOOT - LINE]), seg([HALF, BAND_FOOT - LINE], [HALF, -47]), via([HALF, -47], [0, -51.5], [-HALF, -47]), seg([-HALF, -47], [-HALF, BAND_FOOT - LINE])], thickSeg([-3.5, -50], [-3.5, -59], 2.6)],
  [],
);

// The band: a rounded end each way, and between the scrolls an oval with a small tick inside.
const LEFT_END = -54.5;
const RIGHT_END = 59;
const leftEnd: Region = [via([LEFT_END + 4.5, BAND_TOP], [LEFT_END, BAND_MID], [LEFT_END + 4.5, BAND_FOOT]), seg([LEFT_END + 4.5, BAND_FOOT], [SCROLLS[0] - HALF, BAND_FOOT]), seg([SCROLLS[0] - HALF, BAND_FOOT], [SCROLLS[0] - HALF, BAND_TOP]), seg([SCROLLS[0] - HALF, BAND_TOP], [LEFT_END + 4.5, BAND_TOP])];
const rightEnd: Region = [via([RIGHT_END - 4.5, BAND_FOOT], [RIGHT_END, BAND_MID], [RIGHT_END - 4.5, BAND_TOP]), seg([RIGHT_END - 4.5, BAND_TOP], [SCROLLS[1] + HALF, BAND_TOP]), seg([SCROLLS[1] + HALF, BAND_TOP], [SCROLLS[1] + HALF, BAND_FOOT]), seg([SCROLLS[1] + HALF, BAND_FOOT], [RIGHT_END - 4.5, BAND_FOOT])];
const between: Region = [seg([SCROLLS[0] + HALF, BAND_TOP], [SCROLLS[1] - HALF, BAND_TOP]), seg([SCROLLS[1] - HALF, BAND_TOP], [SCROLLS[1] - HALF, BAND_FOOT]), seg([SCROLLS[1] - HALF, BAND_FOOT], [SCROLLS[0] + HALF, BAND_FOOT]), seg([SCROLLS[0] + HALF, BAND_FOOT], [SCROLLS[0] + HALF, BAND_TOP])];
const OVAL: V = [3, BAND_MID];
const oval = (x: number, y: number): V => vadd(OVAL, [x, y]);
const ovalLine: Piece[] = [
  via(oval(-8.4, 3.6), oval(0, 6.4), oval(8.4, 3.6)),
  via(oval(8.4, 3.6), oval(10.2, 0), oval(8.4, -3.6)),
  via(oval(8.4, -3.6), oval(0, -6.4), oval(-8.4, -3.6)),
  via(oval(-8.4, -3.6), oval(-10.2, 0), oval(-8.4, 3.6)),
  seg(oval(-7, -4.6), oval(-3, -1.6)),
];

// The lozenge on each scroll, with its four eyes.
const WIDE = 8.25;
const HIGH = 11.5;
const EYE = 0.62;
const lozenge = (middle: V, wide: number, high: number): Region => {
  const corners: V[] = [vadd(middle, [0, high]), vadd(middle, [wide, 0]), vadd(middle, [0, -high]), vadd(middle, [-wide, 0])];

  return corners.map((corner, i) => seg(corner, corners[(i + 1) % 4]));
};
const eyed: Region[] = carve(
  [lozenge([0, BAND_MID], WIDE, HIGH)],
  [[0, HIGH / 2], [WIDE / 2, 0], [0, -HIGH / 2], [-WIDE / 2, 0]].map(([dx, dy]) => lozenge([dx, BAND_MID + dy], (WIDE / 2) * EYE, (HIGH / 2) * EYE)),
);

export const tateMamoriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideLine(onPage([-100, BAND_MID], { k: K }), onPage([100, BAND_MID], { k: K }));
  for (const x of SCROLLS) c.guideLine(onPage([x, -100], { k: K }), onPage([x, 100], { k: K }));
  c.group(() => layerParts(c, () => {
    fillPart(c, motif, carve([lobes], [loop]), { k: K });
    fillPart(c, motif, carve([leaf], [...band(veins, LINE), ...dots]), { k: K });
    fillPart(c, motif, carve([curl, disc(HEAD.c, HEAD.r)], []), { k: K });
    fillPart(c, motif, [hook], { k: K });
    fillPart(c, motif, carve(band(ring, CORD), []), { k: K }, GAP);
    for (const x of SCROLLS) fillPart(c, motif, [...scrollTop, ...scrollFoot], { k: K, at: [x * K, 0] }, GAP);
    fillPart(c, motif, carve([leftEnd, rightEnd, between], [...band([...ovalLine, sweep(SIDE_RIGHT, -22, 22)], LINE), disc(oval(-3, -1.6), LINE / 2)]), { k: K }, GAP);
    for (const x of SCROLLS) fillPart(c, motif, eyed, { k: K, at: [x * K, 0] });
  }));
};
