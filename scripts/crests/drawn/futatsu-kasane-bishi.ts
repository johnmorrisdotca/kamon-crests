// 二ツ重ねひし, frame 42 of the 1891 book. The upper lozenge covers the top of the lower one.
import type { Builder } from "../../construct/builder.ts";
import { carve, onPage, seg, toPath } from "../../construct/compass.ts";
import { clockwiseOutline } from "../library/layers.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const width = 90;
const height = 63;
const offset = 23;
const paper = 3;
const lozenge = (y: number, margin = 0) => {
  const scale = 1 + margin * Math.hypot(1 / width, 1 / height);
  const corners: V[] = [[0, y + height * scale], [width * scale, y], [0, y - height * scale], [-width * scale, y]];
  return corners.map((p, i) => seg(p, corners[(i + 1) % 4]));
};

export function futatsuKasaneBishiBuild(c: Builder): void {
  const placing = { k: 1 };
  c.guideCircle(C0, R);
  c.guideLine(onPage([0, R], placing), onPage([0, -R], placing));
  const run = Math.sqrt(R ** 2 - offset ** 2);
  for (const y of [offset, -offset]) {
    const centre = onPage([0, y], placing);
    c.guideCircle(centre, width);
    c.guideCircle(centre, height);
    c.guideLine(onPage([-run, y], placing), onPage([run, y], placing));
  }
  c.fill("diamond", toPath(carve([lozenge(-offset)], [lozenge(offset, paper)]).map(clockwiseOutline), placing));
  c.fill("diamond", toPath([lozenge(offset)], placing));
}
