// 三つ追いかけ茄子: three eggplants chasing round a disc. Measured from frame 29 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, onCircle, tangentCircle, toPath, touch } from "../../construct/compass.ts";
import type { Circle, Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stripRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";

// 1.6 print pixels to the unit, from the middle of the disc. The eggplant at the top, its round end on the left.
const RIM: Circle = { c: [0, 0], r: 99.8 };
const HEAD = onCircle(RIM.c, RIM.r, 148.1 * DEG);
const TIP = onCircle(RIM.c, RIM.r, 29.9 * DEG);
// The inner edge: the belly, the round end that runs into it and the hollow of the stem.
const BELLY: Circle = { c: [-32, 102.4], r: 78 };
const END = tangentCircle(BELLY, -1, { c: HEAD, r: 0 }, 1, 36, [-50, 66]);
const STEM = tangentCircle(BELLY, 1, { c: TIP, r: 0 }, 1, 55, [55, 2]);
const CALYX: Mark[] = [[20.5, 101, 1], [35, 80, 1], [16, 75, 1], [32, 58.5, 1], [19.5, 39.5, 1]];
const WHITE = 2.7;

export const mitsuOikakeNasuBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const turnIn = onCircle(END.c, END.r, Math.atan2(END.c[1] - BELLY.c[1], END.c[0] - BELLY.c[0]));
  const turnOut = touch(BELLY, STEM);
  const fruit: Region = [arcTo(END, HEAD, turnIn, true), arcTo(BELLY, turnIn, turnOut, true), arcTo(STEM, turnOut, TIP, false), arcTo(RIM, TIP, HEAD, true)];
  const parts = carve([fruit], stripRun(CALYX, WHITE));
  for (const turn of [0, 120, 240]) c.fill("eggplant", toPath(parts, { k: R / RIM.r, turn }), "evenodd");
};
