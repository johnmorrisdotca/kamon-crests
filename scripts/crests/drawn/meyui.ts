import type { Builder } from "../../construct/builder.ts";
import { carve, seg, toPath } from "../../construct/compass.ts";
import type { Region } from "../../construct/compass.ts";
import { C0, CX, CY, Path, R, poly } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";

const corners = ([x, y]: Pt, h: number): Pt[] => [[x, y - h], [x + h, y], [x, y + h], [x - h, y]];
const onPage = ([x, y]: Pt): Pt => [CX + x, CY + y];
export const diamond = (at: Pt, h: number): Path => poly(corners(at, h).map(onPage));
const diamondRegion = (at: Pt, h: number): Region => {
  const points = corners(at, h).map(([x, y]): Pt => [x, -y]);

  return points.map((point, i) => seg(point, points[(i + 1) % points.length]));
};

export const eyesOnAxes = (d: number): Pt[] => [[0, -d], [d, 0], [0, d], [-d, 0]];
export const eye = (at: Pt, outer: number, opening: number): Path => diamond(at, outer).join(diamond(at, opening));

export const layout = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideLine([CX - R, CY], [CX + R, CY]);
};

export const ringedSixEyes = (c: Builder): void => {
  c.ring("ring-thin");
  const h = 24;
  for (const y of [-h, h]) {
    for (const x of [-2 * h, 0, 2 * h]) c.fill("knot-eye", eye([x, y], h, 6), "evenodd");
  }
};

export const linkedNineEyes = (c: Builder): void => {
  layout(c);
  // The four corner units reach three shares to the side and two up or down. Their outer tips are on the layout circle.
  const h = R / Math.sqrt(13);
  for (const y of [-2 * h, 0, 2 * h]) {
    for (const x of [-2 * h, 0, 2 * h]) c.fill("knot-eye", eye([x, y], h, 7), "evenodd");
  }
};

/** The nine eyes' squares with one more in each of the four gaps between them, a white line where two squares share a side. */
export const linkedThirteenEyes = (c: Builder): void => {
  layout(c);
  const h = R / Math.sqrt(13);
  // A shared side is drawn back by half the white line, measured along the diagonal.
  const back = 1.25 * Math.SQRT2;
  const held = (i: number, j: number): boolean => Math.abs(i) <= 2 && Math.abs(j) <= 2;
  for (let j = -2; j <= 2; j += 1) {
    for (let i = -2; i <= 2; i += 1) {
      if ((i + j) % 2 !== 0) continue;
      const reach = (x: number, y: number): number => (held(i + x, j + y) ? h - back : h);
      const [se, sw, nw, ne] = [reach(1, 1), reach(-1, 1), reach(-1, -1), reach(1, -1)];
      const [x, y] = [i * h, j * h];
      const square: Pt[] = [
        [x + (ne - nw) / 2, y - (nw + ne) / 2],
        [x + (ne + se) / 2, y + (se - ne) / 2],
        [x + (se - sw) / 2, y + (se + sw) / 2],
        [x - (sw + nw) / 2, y + (sw - nw) / 2],
      ];
      c.fill("knot-eye", poly(square.map(onPage)).join(diamond([x, y], 7)), "evenodd");
    }
  }
};

export const knottedFourEyes = (c: Builder): void => {
  layout(c);
  const d = 56;
  const band = diamond([0, 0], 50).join(diamond([0, 0], 21));
  const eyes = eyesOnAxes(d).reduce((path, at) => path.join(eye(at, R - d, 12)), new Path());
  // The narrow diamonds in the overlaps are left by the crossings of the two sets of boundaries.
  c.fill("knot-eye", eyes.join(band), "evenodd");
};

export const stackedFiveEyes = (c: Builder): void => {
  layout(c);
  const d = 51;
  const front = 49;
  const gap = diamondRegion([0, 0], front + 3);
  for (const at of eyesOnAxes(d)) {
    const behind = carve([diamondRegion(at, R - d)], [diamondRegion(at, 10), gap]);
    c.fill("knot-eye", toPath(behind, { k: 1 }), "evenodd");
  }
  c.fill("knot-eye", eye([0, 0], front, 10), "evenodd");
};
