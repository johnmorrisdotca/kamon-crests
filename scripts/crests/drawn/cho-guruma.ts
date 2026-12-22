import type { Builder } from "../../construct/builder.ts";
import {
  DEG, angleOf, arcA, bowedArc, carve, carveWhere, disc, inside, onCircle, pieceEnd, pieceStart, reversed, rotated, seg, thickArc, thickSeg, toPath, vadd, vdist, vmul, vunit,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { PAPER } from "../library/part.ts";

type Arc = Extract<Piece, { t: "A" }>;

const motif = "butterfly";
const O: V = [0, 0];
const hub = 10.5;
const next = (piece: Piece): Piece => rotated(piece, -60 * DEG);
const arc = (a: V, b: V, bow: number): Arc => bowedArc(a, b, bow) as Arc;
const cut = (a: V, b: V, bow: number, width = PAPER): Region => {
  const { c, r, a0, a1 } = arc(a, b, bow);
  return thickArc(c, r, width, a0, a1);
};
const along = ({ c, r, a0, a1 }: Arc, width: number): Region => thickArc(c, r, width, a0, a1);
const at = ({ c, r, a0, a1 }: Arc, t: number): V => onCircle(c, r, a0 + (a1 - a0) * t);

const tip: V = [-48, 79];
const elbow: V = [-23, 37];
const notch: V = [-15.5, 81.5];
const join: V = [20, 70.5];
const hubLeft = onCircle(O, hub, 135 * DEG);

const leading = arc(tip, elbow, 5);
const spoke = seg(elbow, hubLeft);
const leadingNext = next(leading) as Arc;
const spokeNext = next(spoke);
const corner = at(leadingNext, .47);
const first = arc(tip, notch, 6.2);
const second = arc(notch, join, 6.9);
const third = arc(join, corner, 1.8);

const sector: Region = [
  first, second, third,
  arcA(leadingNext.c, leadingNext.r, leadingNext.a0 + (leadingNext.a1 - leadingNext.a0) * .47, leadingNext.a1),
  spokeNext,
  arcA(O, hub, 75 * DEG, 135 * DEG),
  reversed(spoke),
  reversed(leading),
];

const upper: V[] = [[-26.5, 48], [-9, 46.5], [8.5, 44], [22, 38.2]];
const lower: V[] = [[-24.5, 38.6], onCircle(O, 39, 105 * DEG), onCircle(O, 36, 85 * DEG), [16.4, 30.8]];
const waves = [upper, lower].flatMap((marks) => [
  ...marks.slice(1).map((mark, i) => cut(mark, marks[i], 2.4)),
  ...marks.slice(1, -1).map((mark) => disc(mark, PAPER / 2)),
]);

const ribs = [75, 85, 95, 105, 115].map((angle, i) => {
  const reach = i === 1 ? 36 : i === 3 ? 39 : 28;
  return thickSeg(onCircle(O, hub, angle * DEG), onCircle(O, reach, angle * DEG), PAPER);
});

const eyes: V[] = [[-20, 70.5], [4, 66], [23.5, 56.5]];
const eyeMarks = eyes.flatMap((eye) => {
  const inward = vunit(vmul(eye, -1));
  const across: V = [-inward[1], inward[0]];
  const ripple = (far: number, half: number): Region => cut(
    vadd(vadd(eye, vmul(inward, far)), vmul(across, half)),
    vadd(vadd(eye, vmul(inward, far)), vmul(across, -half)),
    1.3,
  );
  return [disc(eye, 3.4), ripple(8.4, 4.4), ripple(13.2, 6)];
});

const edges = [
  along(leading, PAPER), thickSeg(elbow, hubLeft, PAPER),
  along(leadingNext, PAPER), thickSeg(pieceStart(spokeNext), pieceEnd(spokeNext), PAPER),
  thickArc(O, hub, PAPER, 70 * DEG, 140 * DEG),
];
const wing = carve([sector], [...edges, ...waves, ...ribs, ...eyeMarks]);

const curl: V = [30.5, 76];
const hollow: V = [29.8, 76.3];
const tongueTip: V = [30.2, 74.6];
const tongueRoot: [V, V] = [[20, 84], [20, 70.8]];
const tongueSides = tongueRoot.map((root, i): V => {
  const [x, y] = vunit([tongueTip[0] - root[0], tongueTip[1] - root[1]]);
  return vadd(tongueTip, vmul(i === 0 ? [-y, x] : [y, -x], 2.2));
});
const stem: Region = [seg([31.5, 67], [42.5, 69]), seg([42.5, 69], [38, 54]), seg([38, 54], [32, 60]), seg([32, 60], [31.5, 67])];
const tongue: Region[] = [
  [seg(tongueRoot[0], tongueSides[0]), seg(tongueSides[0], tongueSides[1]), seg(tongueSides[1], tongueRoot[1]), seg(tongueRoot[1], tongueRoot[0])],
  disc(tongueTip, 2.2),
];
const sectorNext = sector.map(next);
const clear = [
  along(second, 2 * PAPER), along(third, 2 * PAPER), disc(join, 1.7), along(leadingNext, PAPER),
];
const drop: V = [32.6, 66];
const lean = angleOf(hollow, drop);
const spread = Math.acos((9 - 3.5) / vdist(hollow, drop));
const flanks: V[] = [onCircle(hollow, 9, lean + spread), onCircle(drop, 3.5, lean + spread), onCircle(drop, 3.5, lean - spread), onCircle(hollow, 9, lean - spread)];
const open = [disc(hollow, 9), flanks.map((from, i) => seg(from, flanks[(i + 1) % 4])), disc(drop, 3.5)];
const hookParts = [disc(curl, 13.5), ...open, ...tongue, stem, sector, sectorNext, ...clear];
const hook = carveWhere(hookParts.flat(), (point) => {
  if (!inside(disc(curl, 13.5), point) && !inside(stem, point)) return false;
  if (open.some((part) => inside(part, point)) && !tongue.some((part) => inside(part, point))) return false;
  return !inside(sector, point) && !inside(sectorNext, point) && !clear.some((part) => inside(part, point));
});

export function choGurumaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [-3, 57, 117, 177, 237, 297]) {
    c.group(() => {
      c.fill(motif, toPath(wing, { k: 1, turn }), "evenodd");
      c.fill(motif, toPath(hook, { k: 1, turn }), "evenodd");
    });
  }
  c.fill(motif, toPath([disc(O, hub - PAPER / 2)], { k: 1 }));
}
