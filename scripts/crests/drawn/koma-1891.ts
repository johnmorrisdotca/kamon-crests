// 五つ駒 and 三つ立ち駒: blank shogi pieces, all in ruled lines. Measured from frame 36 of the 1891 crest book, 1.6 print pixels to the unit.
import type { Builder } from "../../construct/builder.ts";
import { DEG, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/** Half the white line that parts two pieces where the print shares one line. */
const HALF = 1.35;

/** One piece from the foot up: half its foot, half its shoulders, and the heights of the foot, the shoulders and the point. */
const piece = (foot: number, shoulder: number, [low, bend, tip]: [number, number, number], x = 0): Region => {
  const marks: V[] = [[-foot, low], [foot, low], [shoulder, bend], [0, tip], [-shoulder, bend]];
  return marks.map(([u, y], i) => seg([x + u, y], [x + marks[(i + 1) % 5][0], marks[(i + 1) % 5][1]]));
};

/** 五つ駒: five pieces at fifths of the turn, their points to the middle and their shoulders side by side. */
export const itsutsuKomaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(5, 0, R);
  const reach = 98.2;
  const corner: V = [reach * Math.sin(23.1 * DEG), reach * Math.cos(23.1 * DEG)];
  const koma = piece(corner[0], 43.3 * Math.sin(36 * DEG) - HALF / Math.cos(36 * DEG), [corner[1], 43.3 * Math.cos(36 * DEG), 20.2]);
  for (let turn = 0; turn < 360; turn += 72) c.fill("shogi-piece", toPath([koma], { k: R / reach, turn }));
};

/** 三つ立ち駒: three pieces standing side by side on one line. */
export const mitsuTachiKomaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const [step, foot, tall] = [65, 32.5, 79.5];
  const placing = { k: R / Math.hypot(step + foot - HALF, tall / 2) };
  for (const x of [-step, 0, step]) c.fill("shogi-piece", toPath([piece(foot - HALF, 19.3, [-tall / 2, 67.2 - tall / 2, tall / 2], x)], placing));
};
