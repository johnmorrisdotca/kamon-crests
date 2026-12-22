import type { Builder } from "../../construct/builder.ts";
import { DEG, carveWhere, circleCircle, circleThrough, disc, nearest, seg, shortArc, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { W } from "./area.ts";

const GENTIAN = "gentian";
const centre: V = [0, 0];
const HUB = 10.5;
const FIELD = 59.4;
const RIM = 70.6;
const web = (turn: number): Circle => ({ c: at(116, turn), r: 78 });

function at(radius: number, turn: number): V {
  return [radius * Math.sin(turn * DEG), radius * Math.cos(turn * DEG)];
}

function leaf(): Region[] {
  const tip = nearest(circleCircle(web(0).c, 78, web(45).c, 78), centre);
  const foot = at(7, 22.5);
  const sides = [at(60, -67.5), at(60, 112.5)].map((hint) => circleThrough(foot, tip, 28, hint));

  return carveWhere(
    [...sides.flatMap(({ c, r }) => disc(c, r)), ...disc(centre, HUB + W / 2)],
    (p) => sides.every(({ c, r }) => vdist(p, c) < r) && vdist(p, centre) > HUB + W / 2,
  );
}

function petal(): Region[] {
  const [left, middle, right] = [web(-45), web(0), web(45)];

  return carveWhere(
    [...disc(centre, FIELD - W / 2), ...disc(middle.c, middle.r), ...disc(left.c, left.r + W / 2), ...disc(right.c, right.r + W / 2)],
    (p) => vdist(p, centre) < FIELD - W / 2 && vdist(p, middle.c) < middle.r && vdist(p, left.c) > left.r + W / 2 && vdist(p, right.c) > right.r + W / 2,
  );
}

function fold(): Region[] {
  const [left, right] = [web(0), web(45)];

  return carveWhere(
    [...disc(centre, FIELD - W / 2), ...disc(left.c, left.r - W / 2), ...disc(right.c, right.r - W / 2)],
    (p) => vdist(p, centre) < FIELD - W / 2 && vdist(p, left.c) < left.r - W / 2 && vdist(p, right.c) < right.r - W / 2,
  );
}

function crown(apex: number, shoulder: V, foot: number, bow: number): Region {
  const rim = { c: centre, r: RIM + W / 2 };
  const [sx, sy] = shoulder;
  const right: V = [foot, Math.sqrt(rim.r ** 2 - foot ** 2)];
  const left: V = [-foot, right[1]];
  const top: V = [0, apex];
  if (bow === 0) return [seg(top, [sx, sy]), seg([sx, sy], right), shortArc(rim, right, left), seg(left, [-sx, sy]), seg([-sx, sy], top)];

  return [
    seg(top, [sx, sy]),
    shortArc(circleThrough([sx, sy], right, bow, [sx + bow, right[1]]), [sx, sy], right),
    shortArc(rim, right, left),
    shortArc(circleThrough([-sx, sy], left, bow, [-sx - bow, left[1]]), left, [-sx, sy]),
    seg([-sx, sy], top),
  ];
}

export function rindoBuild(c: Builder): void {
  const blade = leaf();
  const flower = petal();
  const lap = fold();
  const large = crown(R, [16, 87], 7.5, 19);
  const small = crown(87, [7.5, 82], 4.5, 0);

  c.guideCircle(C0, R);
  c.guideSpokes(16, 0, R);
  c.fill(GENTIAN, toPath([disc(centre, RIM - W / 2), disc(centre, FIELD + W / 2)], { k: 1 }), "evenodd");
  c.fill(GENTIAN, toPath([disc(centre, HUB - W / 2)], { k: 1 }));
  for (let turn = 0; turn < 360; turn += 45) c.fill(GENTIAN, toPath(blade, { k: 1, turn }));
  for (let turn = 0; turn < 360; turn += 45) c.fill(GENTIAN, toPath(flower, { k: 1, turn }));
  for (let turn = 0; turn < 360; turn += 45) c.fill(GENTIAN, toPath(lap, { k: 1, turn }));
  for (let turn = 0; turn < 360; turn += 45) c.fill(GENTIAN, toPath([large], { k: 1, turn }));
  for (let turn = 0; turn < 360; turn += 45) {
    for (const offset of [16, 29]) c.fill(GENTIAN, toPath([small], { k: 1, turn: turn + offset }));
  }
}
