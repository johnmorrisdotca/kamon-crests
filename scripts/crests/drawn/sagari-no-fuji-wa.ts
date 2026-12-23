// The ring with a three-lobed opening, from frame 15 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, disc, onCircle, toPath, touch } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const LOBE: Circle = { c: [0, 0], r: 80 };
const SHOULDER = 26;
const CUSP = 65;
// The shoulder circle touches the lobe circle from inside and passes through the cusp a sixth of a turn from the lobe's middle.
const LEAN = 60 * DEG - Math.acos((CUSP ** 2 + (LOBE.r - SHOULDER) ** 2 - SHOULDER ** 2) / (2 * CUSP * (LOBE.r - SHOULDER)));

const lobe = (turn: number): Region => {
  const middle = Math.PI / 2 + turn;
  const at = (reach: number, side: number): V => onCircle([0, 0], reach, middle + side);
  const right: Circle = { c: at(LOBE.r - SHOULDER, -LEAN), r: SHOULDER };
  const left: Circle = { c: at(LOBE.r - SHOULDER, LEAN), r: SHOULDER };
  const from = touch(LOBE, right);
  const to = touch(LOBE, left);

  return [arcTo(right, at(CUSP, -60 * DEG), from, true), arcTo(LOBE, from, to, true), arcTo(left, to, at(CUSP, 60 * DEG), true)];
};

export const sagariNoFujiWaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.fill("plain-ring", toPath([disc([0, 0], R), [0, 120, 240].flatMap((turn) => lobe(turn * DEG))], { k: 1 }), "evenodd");
};
