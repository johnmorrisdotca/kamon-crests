import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, carve, circleThrough, disc, onCircle, seg, shortArc, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { gentianFlower } from "../library/gentian-flower.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";

const GENTIAN = "gentian";
const SASA = "bamboo-grass";
const TURNS = [0, 120, 240];

function at(radius: number, turn: number): V {
  return [radius * Math.sin(turn * DEG), radius * Math.cos(turn * DEG)];
}

function turned([x, y]: V, turn: number): V {
  const a = turn * DEG;

  return [x * Math.cos(a) + y * Math.sin(a), y * Math.cos(a) - x * Math.sin(a)];
}

function blade(c: Builder, turn: number, foot: V, tip: V, width: number, roundedBase = false, midrib = true): void {
  const [a, b] = [turned(foot, turn), turned(tip, turn)];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);

  leafLens.build(c, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], Math.atan2(b[0] - a[0], b[1] - a[1]) / DEG, length, {
    motif: SASA, keyline: PAPER, paper: PAPER, width: width / length, roundedBase, midrib,
  });
}

function sideFlower(tip: V): Region {
  const [x, y] = tip;
  const right: V[] = [[0, 0], [6.3, -9.3], [14, -7.2], [8, -19], [7, -26]];
  const corners = [...right, ...right.slice(1).reverse().map(([px, py]): V => [-px, py])];

  return corners.map(([px, py], index) => {
    const [qx, qy] = corners[(index + 1) % corners.length];

    return seg([x + px, y + py], [x + qx, y + qy]);
  });
}

export function mitsuRindoBuild(c: Builder): void {
  const neck: V = [0, 60];

  c.precision(2);
  c.guideCircle(C0, R);
  for (const turn of TURNS) {
    c.group(() => layerParts(c, () => {
      for (const side of [-1, 1]) fillPart(c, GENTIAN, [sideFlower([side * 42.5, 84.5])], { k: 1, turn }, PAPER);
      for (const side of [-1, 1]) blade(c, turn, neck, at(93, side * 60), 21);
      for (const side of [-1, 1]) blade(c, turn, [0, 58], at(59, side * 60), 22);
      blade(c, turn, neck, [0, 0], 30, true);
      blade(c, turn, [-8, 64.5], [8, 64.5], 9.5, false, false);
      gentianFlower.build(c, turned([0, 79], turn), turn, 17, { motif: GENTIAN, keyline: PAPER, paper: PAPER });
    }));
  }
}

function huggingLeaf(room: number, side: number, under: number, vein: number): Region[] {
  const foot: V = [0, room];
  const tip = at(room, side * 60);
  const inner = circleThrough(foot, tip, under, at(300, side * 30));
  const rib = circleThrough(foot, tip, vein, at(-300, side * 30));
  const from = angleOf(rib.c, foot);
  const sweep = Math.atan2(Math.sin(angleOf(rib.c, tip) - from), Math.cos(angleOf(rib.c, tip) - from));
  const [a0, a1] = [from + .14 * sweep, from + .86 * sweep];
  const edge = [shortArc({ c: [0, 0], r: room }, foot, tip), shortArc(inner, tip, foot)];

  return carve([edge], [thickArc(rib.c, rib.r, PAPER, a0, a1), disc(onCircle(rib.c, rib.r, a0), PAPER / 2), disc(onCircle(rib.c, rib.r, a1), PAPER / 2)]);
}

export function mitsuSasaRindoBuild(c: Builder): void {
  const rim = 67;
  const band = 3.2;
  const room = rim - band - PAPER;
  const heart = 80.5;

  c.precision(2);
  c.guideCircle(C0, R);
  c.guideCircle(C0, rim);
  c.guideCircle(C0, rim - band);
  c.fill(GENTIAN, toPath([disc([0, 0], rim), disc([0, 0], rim - band)], { k: 1 }), "evenodd");
  for (const turn of TURNS) {
    c.group(() => layerParts(c, () => {
      for (const side of [-1, 1]) fillPart(c, SASA, huggingLeaf(room, side, 116, 148), { k: 1, turn }, PAPER);
      for (const side of [-1, 1]) blade(c, turn, [0, room - 2], at(40, side * 60), 22);
      blade(c, turn, [0, room], [0, 0], 30, true);
    }));
    c.group(() => {
      gentianFlower.build(c, turned([0, heart], turn), turn, R - heart, { motif: GENTIAN, mark: "veins", paper: WEIGHT.hair });
      for (const side of [-1, 1]) gentianFlower.build(c, at(heart, turn + side * 38.5), turn + side * 38.5, R - heart, { motif: GENTIAN, mark: "veins", width: .78, paper: WEIGHT.hair });
    });
  }
}

export function rikyuRindoBuild(c: Builder): void {
  const rim = 63.5;

  c.precision(2);
  c.guideCircle(C0, R);
  c.guideCircle(C0, rim);
  for (const turn of TURNS) {
    c.group(() => layerParts(c, () => {
      for (const side of [-1, 1]) gentianFlower.build(c, at(76, turn + side * 37), turn + side * 37, 13, { motif: GENTIAN, keyline: PAPER, paper: PAPER });
      for (const side of [-1, 1]) fillPart(c, SASA, huggingLeaf(rim, side, 257, 130), { k: 1, turn }, PAPER);
      for (const side of [-1, 1]) blade(c, turn, [0, rim - 2], at(40, side * 60), 19);
      blade(c, turn, [0, rim], [0, 0], 26, true);
      blade(c, turn, [-13, rim + 2], [13, rim + 2], 8, false, false);
      gentianFlower.build(c, turned([0, 79], turn), turn, 17, { motif: GENTIAN, keyline: PAPER, paper: PAPER });
    }));
  }
}
