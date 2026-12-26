import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, rotated, thickArc, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both } from "./heart-tachibana.ts";
import { bookFeather } from "./takanoha.ts";
import type { BookFeather } from "./takanoha.ts";

const feather: BookFeather = {
  half: 26, tip: { at: 74, r: 26 }, quill: { at: 38, r: 26 },
  shaft: 2.5, end: 0, downs: [], bars: [[45, 51, 57], [72, 78, 84]], slope: 0.56,
};

const turn = (loop: Region, angle: number): Region => loop.map((edge) => rotated(edge, angle * DEG));

export const mutsuTakanohaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const placing = { k: R / 100 };
  const line = WEIGHT.hair / placing.k;
  const cut = bookFeather(feather, line).cut.map((loop) => turn(loop, 90));
  const hub = 14;
  const vane = both([[0, 100], [15, 95], [23, 85], [27, 72], [28, 60], [25, 49], [18, 38], [12, 28], [5, 12, 1]]);
  const root = [19, 25, 31].flatMap((at) =>
    [-1, 1].map((side) => thickArc([-side * 22, at + 55], 60.2, line, (-90 + side * 23.6) * DEG, (-90 + side * 62) * DEG)),
  );
  const ink = carve([vane], [...cut, ...root, disc([0, 0], hub + line)]).map(clockwiseOutline);
  for (let i = 0; i < 6; i += 1) {
    c.fill("hawk-feather", toPath(ink.map((loop) => turn(loop, -60 * i)), placing), "evenodd");
  }
  const centre = carve([disc([0, 0], hub)], [disc([0, 0], 2.5)]).map(clockwiseOutline);
  c.fill("hawk-feather", toPath(centre, placing), "evenodd");
};
