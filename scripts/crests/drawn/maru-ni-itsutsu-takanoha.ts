import { RING_GAP, WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, rotated, toPath } from "../../construct/compass.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both } from "./heart-tachibana.ts";
import type { BookFeather } from "./takanoha.ts";
import { bookFeather } from "./takanoha.ts";

const feather: BookFeather = {
  half: 29, tip: { at: 71, r: 29 }, quill: { at: 45, r: 29 },
  shaft: 3, end: 0, downs: [], bars: [[22, 29, 36], [47, 54, 61], [73, 80, 87]], slope: 0.52,
};

export const maruNiItsutsuTakanohaBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-medium") - RING_GAP;
  const placing = { k: reach / 100 };
  const line = WEIGHT.hair / placing.k;
  const hub = 17;
  const { cut } = bookFeather(feather, line);
  const outline = both([[0, 100], [16, 95], [25, 85], [29, 72], [29, 57], [26, 45], [21, 35], [15, 27], [10, 20], [6, 14, 1]]);
  const vane = carve([outline], [...cut.map((loop) => loop.map((edge) => rotated(edge, 90 * DEG))), disc([0, 0], hub + line)]).map(clockwiseOutline);
  for (let i = 0; i < 5; i += 1) {
    const paths = vane.map((loop) => loop.map((edge) => rotated(edge, (-72 * i) * DEG)));
    c.fill("hawk-feather", toPath(paths, placing), "evenodd");
  }
  const centre = carve([disc([0, 0], hub)], [disc([0, 0], 3.5)]).map(clockwiseOutline);
  c.fill("hawk-feather", toPath(centre, placing), "evenodd");
};
