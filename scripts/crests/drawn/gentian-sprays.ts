import type { Builder } from "../../construct/builder.ts";
import { DEG, seg } from "../../construct/compass.ts";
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
