import type { Builder } from "../../construct/builder.ts";
import { carve, carveWhere, DEG, disc, inside, rotated, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const centre: V = [0, 0];
const top: V = [0, 113];
const radius = 81;
const width = 11;
const gap = 1.6;
const room = 84;
const turn = (loop: Region, angle: number): Region => loop.map((edge) => rotated(edge, -angle * DEG));

export const itsutsuWachigaiBuild = (c: Builder): void => {
  const band = thickArc(top, radius, width, -145 * DEG, -35 * DEG);
  const over = turn(thickArc(top, radius, width + gap * 2, -145 * DEG, -35 * DEG), 72);
  const field = disc(centre, room + 1);
  const arc = carveWhere([...band, ...over, ...field], (p) => inside(band, p) && !inside(over, p) && inside(field, p));
  const seam = thickArc(top, radius + width / 2 + gap / 2, gap, -65 * DEG, -30 * DEG);
  const angles = [0, 72, 144, 216, 288];
  const rim = carve([disc(centre, R)], [disc(centre, room), ...angles.map((angle) => turn(seam, angle))]);
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, room);
  c.fill("linked-rings", toPath(rim, { k: 1, turn: 2 }), "evenodd");
  for (const angle of angles) {
    c.fill("linked-rings", toPath(arc, { k: 1, turn: angle + 2 }), "evenodd");
  }
};
