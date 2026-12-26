// 大関沢瀉: a standing arrowhead in a band of sixteen peaks. Frame 15 of the 1891 book.
import type { Builder } from "../../construct/builder.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { DEG, onCircle, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { standingOmodakaBuild } from "./standing-omodaka.ts";

const edge = (peak: number, hollow: number): Region => {
  const points = Array.from({ length: 32 }, (_, i) => onCircle([0, 0], i % 2 === 0 ? peak : hollow, (90 - i * 11.25) * DEG));
  return points.map((p, i) => seg(p, points[(i + 1) % points.length]));
};

export const ozekiOmodakaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 84);
  c.guideCircle(C0, 82);
  c.guideCircle(C0, 70);
  c.fill("frame", toPath([edge(R, 84), edge(82, 70)].map(clockwiseOutline), { k: 1 }), "evenodd");
  standingOmodakaBuild(c, "sword-leaf", {
    hub: [0, 4],
    top: 61,
    shoulder: [19, 8],
    sideTip: [49, -46],
    cleft: -17,
    outlineRadii: [88, 61, 99],
    sideVein: [[46, -43], 116],
    veinWidth: 2,
    sprigRoot: [27, -9],
    flowers: [
      { centre: [27, 12], direction: 105 },
      { centre: [35, 26], direction: 98 },
      { centre: [50, 29], direction: 42 },
      { centre: [54, 15], direction: 18 },
      { centre: [48, 3], direction: -20 },
    ],
    sprigScale: .76,
    stemTop: [22, -29],
    stemFoot: [10, -70],
    stemRadius: 104,
    stemWidths: [6, 5],
    clockwise: true,
  });
};
