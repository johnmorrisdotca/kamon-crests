// 糸輪に向こう梔子: one gardenia seen from the front, six equal pointed petals round a disc. Measured from frame 32 of the 1891 crest book.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, disc, onCircle, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const NOTCH = 55;
const BOW = 2.6;
const HEART = 11.3;
const W = 2.4;

export const itowaNiMukoKuchinashiBuild = (c: Builder): void => {
  c.precision(3);
  const reach = c.ring("ring-thread") - RING_GAP;
  const corners = Array.from({ length: 12 }, (_, i): V => onCircle([0, 0], i % 2 === 0 ? reach : NOTCH, (90 - 30 * i) * DEG));
  const flower: Region = corners.map((corner, i) => bowedArc(corner, corners[(i + 1) % 12], BOW));
  c.fill("gardenia", toPath([flower, disc([0, 0], HEART + W / 2), disc([0, 0], HEART - W / 2)], { k: 1 }), "evenodd");
};
