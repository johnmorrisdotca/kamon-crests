// 六つ瓢箪, as the 1892 crest book draws 六ッ瓢箪 (frame 44, right page, first row, fourth column from the right) and the 1891
// book 六ツひょうたん (frame 43, left page, first row, fourth column): six gourds turning about the centre like a pinwheel. Each
// is a round bulb on a neck that swells near the centre and is pinched before the bulb; every two side by side share the S line
// between them.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, disc, lineLine, nearest, onCircle, reversedRun, thickArc, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** The arc from `a` through `m` to `b`, its circle struck through the three. */
const arcVia = (a: V, m: V, b: V): Piece => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const turn = (p: V, q: V): V => [p[0] - (q[1] - p[1]), p[1] + (q[0] - p[0])];
  const centre = lineLine(mid(a, m), turn(mid(a, m), m), mid(m, b), turn(mid(m, b), b));
  const cross = (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]);
  return arcTo({ c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) }, a, b, cross > 0);
};

/** A bulb: its circle's middle this far out on the gourd's axis, and its radius; the two reach the layout circle. */
const BULB = [63, 33];
/** The S line leaves its chord by this turn, and passes from one arc to the other this far along it. */
const BEND = 32;
const SPLIT = 0.58;
const PARTING = 2;
/** The pinwheel stands turned as the cell prints it, a gourd this far left of the top. */
const TURN = 25;

export const mutsuHyotanBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  const centre: V = [0, 0];
  const bulb = { c: onCircle(centre, BULB[0], 90 * DEG), r: BULB[1] };
  /** Where the bulb crosses the next one, a twelfth of a turn to each side of the axis. */
  const notch = (side: 1 | -1): V => {
    const next = { c: onCircle(centre, BULB[0], (90 + side * 60) * DEG), r: BULB[1] };

    return nearest(circleCircle(bulb.c, bulb.r, next.c, next.r), onCircle(centre, R, (90 + side * 30) * DEG));
  };
  /** The S line from the centre to a notch: an arc bowed to the left as far as the split, then one bowed to the right. */
  const line = (end: V): Piece[] => {
    const along = (part: number, off: number): V => [end[0] * part - end[1] * off, end[1] * part + end[0] * off];
    const sag = (part: number): number => (part / 2) * Math.tan((BEND / 2) * DEG);
    const turn = along(SPLIT, 0);

    return [arcVia(centre, along(SPLIT / 2, sag(SPLIT)), turn), arcVia(turn, along((1 + SPLIT) / 2, -sag(1 - SPLIT)), end)];
  };
  const [right, left] = [line(notch(-1)), line(notch(1))];
  const gourd: Region = [...right, arcTo(bulb, notch(-1), notch(1), true), ...reversedRun(left)];
  // The white along each arc, with a round end at its notch so that the line opens cleanly into the paper.
  const parting = [
    ...[...right, ...left].map((arc): Region => (arc.t === "A" ? thickArc(arc.c, arc.r, PARTING, Math.min(arc.a0, arc.a1), Math.max(arc.a0, arc.a1)) : [])),
    disc(notch(-1), PARTING / 2 + 0.01),
    disc(notch(1), PARTING / 2 + 0.01),
  ];
  const shape = carve([gourd], parting);
  for (const turn of [0, 60, 120, 180, 240, 300]) c.fill("bottle-gourd", toPath(shape, { k: 1, turn: turn - TURN }));
};
