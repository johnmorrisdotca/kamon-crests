// 三つ並び鼓胴: three upright drum bodies. Measured from frame 26 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { moved, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { drumBody } from "./kodo.ts";

export function mitsuNarabiKodoBuild(c: Builder): void {
  const half = 61.7;
  const high = 155;
  const body = drumBody(half,high,21,36);
  const k = R / Math.hypot(3 * half,high);
  c.guideCircle(C0,R);
  for (const x of [0,2 * half,-2 * half]) {
    c.fill("hand-drum",toPath([body.map(piece=>moved(piece,[x,0]))],{k}));
  }
}
