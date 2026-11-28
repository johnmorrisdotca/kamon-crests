// 柳生笠, as the 1892 crest book draws 柳生笠 (frame 16, right page, second row, fourth column from the right): two broad hats, the
// right one in front of the left. Each is a crescent of brim under a small crown, the hollow of its underside showing below the
// brim's front edge, and two ties hanging from it. Every curve is a compass arc struck through three of the cell's points; the
// numbers are its pixels from the foot of the front hat's crown, y up.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { arcTo, carve, lineLine, seg, thickArc, thickSeg, toPath, vadd } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

/** The arc from `a` through `m` to `b`, its circle struck through the three. */
const arcVia = (a: V, m: V, b: V) => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const turn = (p: V, q: V): V => [p[0] - (q[1] - p[1]), p[1] + (q[0] - p[0])];
  const centre = lineLine(mid(a, m), turn(mid(a, m), m), mid(m, b), turn(mid(m, b), b));
  const cross = (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]);
  return arcTo({ c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) }, a, b, cross > 0);
};
const lineVia = (a: V, m: V, b: V, w: number): Region => {
  const arc = arcVia(a, m, b);
  if (arc.t !== "A") return [];
  return thickArc(arc.c, arc.r, w, arc.a0, arc.a1);
};
const mirror = ([x, y]: V): V => [-x, y];

/** The brim's tips 99 to either side and 73 down; its top through 57.5 out and 21.5 down to the crown's foot 24 out. */
const TIP: V = [99, -73];
const SHOULDER: V = [57.5, -21.5];
const FOOT: V = [24, 0];
/** The crown, a flat-topped frustum: its rim's corners 25 out and 22 up, its top face bowing to 31 and the rim's front edge to 13.7. */
const RIM: V = [25, 22];
/** Three pleats down the crown into the brim, 15 left, 2 left and 11 right, from the rim to 17 down. */
const PLEATS = [-15, -2, 11];
/** The hollow under the brim, from 76 to either side at 60 down, its lower edge bowing to 86 down. */
const HOLLOW = { side: [76, -60] as V, low: -86 };

/** One hat, its crown's foot at `at`: brim and crown in one, the hollow below the brim's front edge with its cords, and its ties. */
const hat = (at: V, leftTip: V, ties: [V, V][], cords: [V, V, V][]): { top: Region; hollow: Region; parts: Region[]; lines: Region[]; front: Region } => {
  const p = (q: V): V => vadd(q, at);
  const top: Region = [
    arcVia(p(leftTip), p(mirror(SHOULDER)), p(mirror(FOOT))),
    seg(p(mirror(FOOT)), p(mirror(RIM))),
    arcVia(p(mirror(RIM)), p([0, 31]), p(RIM)),
    seg(p(RIM), p(FOOT)),
    arcVia(p(FOOT), p(SHOULDER), p(TIP)),
    arcVia(p(TIP), p([0, -45]), p(leftTip)),
  ];
  const hollow: Region = [arcVia(p(mirror(HOLLOW.side)), p([0, -45]), p(HOLLOW.side)), arcVia(p(HOLLOW.side), p([0, HOLLOW.low]), p(mirror(HOLLOW.side)))];
  const parts = [
    lineVia(p(HOLLOW.side), p([0, HOLLOW.low]), p(mirror(HOLLOW.side)), 3.5),
    ...cords.map(([a, m, b]) => lineVia(p(a), p(m), p(b), 4)),
    ...ties.map(([a, b]) => thickSeg(p(a), p(b), 7)),
  ];
  const lines = [
    lineVia(p(mirror(RIM)), p([0, 13.7]), p(RIM), 3),
    ...PLEATS.map((x) => thickSeg(p([x, 13]), p([x, -17]), 2.5)),
    lineVia(p(leftTip), p(mirror(SHOULDER)), p(mirror(FOOT)), 3),
  ];
  const front = lineVia(p(TIP), p([0, -45]), p(leftTip), 3);
  return { top, hollow, parts, lines, front };
};

export const yagyuGasaBuild = (c: Builder): void => {
  // The back hat's brim reaches farther to the left, and its one tie hangs down to the left.
  const back = hat([-106.5, 7], [-116, -68.5], [[[9, -48.5], [-41, -93.5]]], [[[-38, -46], [-12, -62], [12, -50]]]);
  const front = hat([0, 0], mirror(TIP), [[[-16, -50], [-1, -119]], [[6.5, -50], [29, -114]]], [[[-55, -50], [-12, -82], [35, -49]], [[-28, -49], [20, -82], [62, -52]]]);
  const centre: V = [-62, -41];
  const k = R / 164;
  const placing = { k, at: [-centre[0] * k, -centre[1] * k] as V };
  const cover = [front.top, front.hollow, ...front.parts, ...front.lines];
  c.guideCircle(C0, R);
  c.group(() => {
    c.fill("conical-hat", toPath(carve([back.top], [back.front, back.hollow, ...back.lines, ...cover]), placing));
    for (const part of back.parts) {
      const shown = carve([part], cover);
      if (shown.length > 0) c.fill("conical-hat", toPath(shown, placing));
    }
  });
  c.group(() => {
    c.fill("conical-hat", toPath(carve([front.top], [front.front, front.hollow, ...front.lines]), placing));
    for (const part of front.parts) c.fill("conical-hat", toPath(carve([part], [front.front]), placing));
  });
};
