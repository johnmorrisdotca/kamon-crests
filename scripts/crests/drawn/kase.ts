import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const polygon = (points: V[]): Region => points.map((p, i) => seg(p, points[(i + 1) % points.length]));

const eye = ([x, y]: V, h: number): Region =>
  polygon([[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]]);

export const kaseBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.guideSpokes(4, 0, R);
  const upper = thickSeg([0, -84], [0, 84], 76);
  const across = thickSeg([-84, 0], [84, 0], 76);
  const holes: V[] = [[-28, -28], [-28, 28], [28, 28], [28, -28]];
  const drawn = carve([upper, across], holes.map((at) => eye(at, 9.3)));

  c.fill("skein-frame", toPath(drawn, { k: 1 }), "evenodd");
};

/** The diamond lies in front of the four T-shaped ends and the cross (frame 16, right r1c4). */
export const kakuKaseBuild = (c: Builder): void => {
  const outer = 66;
  const inner = 46;
  const arm = 10.5;
  const barIn = 69.5;
  const barOut = 85;
  const barHalf = 43;
  const gap = 1.4;
  const cutOutside = outer + Math.SQRT2 * gap;
  const cutInside = inner - Math.SQRT2 * gap;
  const placing = { k: R / Math.hypot(barHalf, barOut) };
  const diamond = (r: number): Region => polygon([[0, r], [r, 0], [0, -r], [-r, 0]]);
  const turns = [0, 90, 180, 270].map((deg) => -deg * DEG);
  const end = polygon([[-barHalf, barOut], [barHalf, barOut], [barHalf, barIn], [arm, barIn], [arm, cutOutside - arm],
    [0, cutOutside], [-arm, cutOutside - arm], [-arm, barIn], [-barHalf, barIn]]);
  const ends = turns.map((a) => end.map((p) => rotated(p, a)));
  const quadrant = [seg([0, cutInside], [arm, cutInside - arm]), seg([arm, cutInside - arm], [arm, arm]),
    seg([arm, arm], [cutInside - arm, arm]), seg([cutInside - arm, arm], [cutInside, 0])];
  const cross = turns.flatMap((a) => quadrant.map((p) => rotated(p, a)));
  const frame = [diamond(outer), diamond(inner)];

  c.precision(3);
  c.guideCircle(C0, R);
  for (const r of [cutOutside, outer, inner, cutInside]) c.guideCircle(C0, r * placing.k);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  for (const outline of [...frame, cross, ...ends]) c.guidePath(toPath([outline], placing));
  c.fill("skein-frame", toPath(frame, placing), "evenodd");
  c.fill("skein-frame", toPath([cross], placing));
  for (const piece of ends) c.fill("skein-frame", toPath([piece], placing));
};
