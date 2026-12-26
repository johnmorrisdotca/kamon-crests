// 二筋筒守, frame 35 of the 1891 book. The two cords lie along the level cut in the outer ring.
import type { Builder } from "../../construct/builder.ts";
import { carve, DEG, disc, rotated, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { solid } from "./solid-parts.ts";

const scroll = both([[0, 82], [3, 81, 1], [3, 76, 1], [10, 75], [15, 72, 1], [15, -71, 1], [7, -74], [3, -74, 1], [3, -79, 1], [0, -80]]);
const slip = [29, -30].flatMap((y) => line([[16, y, 1], [2, y, 1], [2, y > 0 ? 6 : -6, 1]], 1.8));
const lip = line([[-16, 73], [-8, 69], [0, 68], [8, 69], [16, 73]], 1.8);
const tie = [-6, 0, 6].flatMap((y) => line([[-16, y + 2], [0, y], [16, y + 2]], 1.8));
const half = smoothRun([[1, 96, 1], [13, 95, 1], [13, 87, 1], [7, 88], [1, 91, 1]]);
const end = smoothRun([[15, 94.8, 1], [29, 91.5, 1], [26, 81.2, 1], [20, 82], [15, 86, 1]]);

export function futasujiTsutsuMamoriBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const cord = carve([disc([0, 0], R)], [disc([0, 0], 85), thickSeg([-98, 0], [98, 0], 5), thickSeg([-31, 90], [31, 90], 30), thickSeg([-31, -90], [31, -90], 30)]);
  const inner = carve([disc([0, 0], 60)], [disc([0, 0], 52)]);
  const bars = [-6, 6].map((y) => thickSeg([-88, y], [88, y], 5));
  const crosses = [
    solid(scroll, [...lip, ...slip]),
    solid(scroll, [...lip, ...slip, ...tie]),
  ];
  const cross = crosses.map(({ ink, edge }, i) => {
    const place = (loop: Region): Region => loop.map((part) => rotated(part, (i === 0 ? 45 : -45) * DEG));
    return { ink: ink.map(place), edge: edge === undefined ? undefined : place(edge) };
  });
  const parts = stacked([{ ink: carve(inner, [thickSeg([-70, 0], [70, 0], 21)]) }, { ink: carve([...cord, ...bars], []) }, ...cross], 1.8);
  for (const loops of parts) c.fill("gion-amulet", toPath(loops, { k: 1 }), "evenodd");
  const beads = pair([half, end]);
  for (const turn of [0, 180]) c.fill("gion-amulet", toPath(beads, { k: 1, turn }), "evenodd");
}
