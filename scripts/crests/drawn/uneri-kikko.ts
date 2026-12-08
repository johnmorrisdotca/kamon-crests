import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { DEG, bowedArc, carveWhere, disc, inside, pieceEnd, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

// うねりきつかう, frame 41 R r4c1. The points are full-resolution cell pixels centred on the weave.
const point = ([x, y]: V): V => [x - 173, 175 - y];
const line = (a: V, b: V): Piece => seg(point(a), point(b));
const arc = (a: V, b: V, rise: number): Piece => bowedArc(point(a), point(b), rise);
const positions = [0, 120, 240];
const clearance = 3.5;

const longRun: Region = [
  line([170, 42], [170, 70]),
  arc([170, 70], [119, 116], -8),
  arc([119, 116], [139, 178], -12),
  line([139, 178], [140, 205]),
  line([140, 205], [93, 182]),
  line([93, 182], [93, 88]),
  line([93, 88], [170, 42]),
];

const endRun: Region = [
  line([197, 49], [264, 86]),
  line([264, 86], [264, 130]),
  line([264, 130], [241, 118]),
  arc([241, 118], [197, 75], -11),
  line([197, 75], [197, 49]),
];

const crossingRun: Region = [
  line([116, 113], [143, 101]),
  line([143, 101], [190, 127]),
  arc([190, 127], [231, 144], -2),
  line([231, 144], [231, 170]),
  arc([231, 170], [198, 191], 3),
  arc([198, 191], [166, 141], -13),
  arc([166, 141], [116, 142], -2),
  line([116, 142], [116, 113]),
];

function margin(run: Region): Region[] {
  return run.flatMap((edge): Region[] => [
    edge.t === "A" ? thickArc(edge.c, edge.r, 2 * clearance, edge.a0, edge.a1) : thickSeg(edge.a, edge.b, 2 * clearance),
    disc(pieceEnd(edge), clearance),
  ]);
}

const turn = (run: Region, degrees: number): Region => run.map((edge: Piece) => rotated(edge, degrees * DEG));

/** Rule the angular runs and leave paper at the joints where each band passes behind another. */
export function uneriKikkoBuild(c: Builder): void {
  const inner = c.ring("ring-medium");
  const k = (inner - RING_GAP) / Math.hypot(...point([170, 42]));
  const longRuns = positions.map((angle) => turn(longRun, angle));
  const under = longRuns.flatMap((run) => [run, ...margin(run)]);
  const behind = (run: Region) => carveWhere(
    [run, ...under].flat(),
    (p) => inside(run, p) && !under.some((guard) => inside(guard, p)),
  ).map(reversedRun);
  const middle = behind(crossingRun);
  const end = behind(endRun);
  c.precision(3);
  for (const angle of positions) {
    const placing = { k, turn: angle };
    c.group(() => {
      c.fill("tortoise-shell", toPath([longRun], placing));
      c.fill("tortoise-shell", toPath(middle, placing));
      c.fill("tortoise-shell", toPath(end, placing));
    });
  }
}
