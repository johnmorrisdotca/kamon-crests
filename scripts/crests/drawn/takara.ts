// 宝むすび: frame 21 of the 1892 crest book, left page, third row, first column from the right.
// The printed runs are squared up to parallel banks, with the two sides and the four hairpins paired.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, carveWhere, disc, rotated, seg, toPath, vadd, vdist, vmul } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

const slope = 36;
const tilt = 2;
const halfCord = 6.5;
const paper = 1.8;
const hairpinRadius = 14.5;
const loopRadius = 15;
const hairpinWidth = 31;
const pitch = 2 * hairpinRadius;
const sin = Math.sin(slope * DEG);
const cos = Math.cos(slope * DEG);
const loopReach = (pitch + loopRadius) / sin;
const hairpinHeight = (hairpinRadius + hairpinWidth * sin) / cos;

const rising = { normal: [-sin, cos] as V, tangent: [cos, sin] as V };
const falling = { normal: [sin, cos] as V, tangent: [cos, -sin] as V };

interface Turn {
  centre: V;
  radius: number;
  from: number;
  sweep: number;
}

interface Run {
  direction: typeof rising;
  offset: number;
  ends: [V, V];
}

const riseBank = 90 + slope;
const fallBank = 90 - slope;
const left: Turn = { centre: [-loopReach, 0], radius: loopRadius, from: fallBank, sweep: 180 + 2 * slope };
const right: Turn = { centre: [loopReach, 0], radius: loopRadius, from: fallBank - 180, sweep: 180 + 2 * slope };
const upperRight: Turn = { centre: [hairpinWidth, hairpinHeight], radius: hairpinRadius, from: riseBank - 180, sweep: 180 };
const upperLeft: Turn = { centre: [-hairpinWidth, hairpinHeight], radius: hairpinRadius, from: fallBank, sweep: 180 };
const lowerLeft: Turn = { centre: [-hairpinWidth, -hairpinHeight], radius: hairpinRadius, from: riseBank, sweep: 180 };
const lowerRight: Turn = { centre: [hairpinWidth, -hairpinHeight], radius: hairpinRadius, from: fallBank - 180, sweep: 180 };
const turns = [left, upperRight, lowerLeft, right, upperLeft, lowerRight];

const seat = (turn: Turn, direction: typeof rising, side: 1 | -1): V =>
  vadd(turn.centre, vmul(direction.normal, turn.radius * side));

const runs: Run[] = [
  { direction: rising, offset: pitch, ends: [seat(left, rising, -1), seat(upperRight, rising, 1)] },
  { direction: rising, offset: 0, ends: [seat(upperRight, rising, -1), seat(lowerLeft, rising, 1)] },
  { direction: rising, offset: -pitch, ends: [seat(lowerLeft, rising, -1), seat(right, rising, 1)] },
  { direction: falling, offset: pitch, ends: [seat(right, falling, -1), seat(upperLeft, falling, 1)] },
  { direction: falling, offset: 0, ends: [seat(upperLeft, falling, -1), seat(lowerRight, falling, 1)] },
  { direction: falling, offset: -pitch, ends: [seat(lowerRight, falling, -1), seat(left, falling, 1)] },
];

// The visible crossing on the rising middle run fixes the alternation along the single cord.
const crossings: [over: number, under: number][] = [
  [0, 5], [4, 0], [0, 3],
  [3, 1], [1, 4], [5, 1],
  [2, 5], [4, 2], [2, 3],
];

const dot = (a: V, b: V): number => a[0] * b[0] + a[1] * b[1];

const onRun = (run: Run, p: V, halfWidth: number): boolean => {
  const along = dot(p, run.direction.tangent);
  const a = dot(run.ends[0], run.direction.tangent);
  const b = dot(run.ends[1], run.direction.tangent);

  return Math.abs(dot(p, run.direction.normal) - run.offset) < halfWidth && along > Math.min(a, b) && along < Math.max(a, b);
};

const onTurn = (turn: Turn, p: V): boolean => {
  if (Math.abs(vdist(turn.centre, p) - turn.radius) >= halfCord) return false;
  const angle = angleOf(turn.centre, p) / DEG;

  return ((angle - turn.from + 360) % 360) <= turn.sweep;
};

const ruled = (run: Run, offset: number): Piece => {
  const onLine = vmul(run.direction.normal, run.offset + offset);
  const direction = vmul(run.direction.tangent, 300);

  return seg(vadd(onLine, vmul(direction, -1)), vadd(onLine, direction));
};

export const takaraBuild = (builder: Builder, part: string, reach: number): void => {
  const inked = (point: V): boolean => turns.some((turn) => onTurn(turn, point)) ||
    runs.some((run, i) => onRun(run, point, halfCord) &&
      !crossings.some(([over, under]) => i === under && onRun(runs[over], point, halfCord + paper)));
  const outlines = [
    ...turns.flatMap(({ centre, radius }) => [...disc(centre, radius - halfCord), ...disc(centre, radius + halfCord)]),
    ...runs.flatMap((run) => [halfCord, -halfCord, halfCord + paper, -halfCord - paper].map((offset) => ruled(run, offset))),
  ];
  const loops = carveWhere(outlines, inked).map((loop) => loop.map((edge) => rotated(edge, tilt * DEG)));
  const scale = reach / (loopReach + loopRadius + halfCord);

  builder.precision(3);
  builder.guideCircle(C0, reach);
  builder.fill(part, toPath(loops, { k: scale }), "evenodd");
};
