// 三つ蔓河骨, frame 33 R r2c3. Three ribbed leaves hang inside a ring of vine; beside each leaf's stalk a shoot leaves the vine and curls in.
// The frame: x to the right, y up, in the page's own units. One leaf with its stalk and shoot is struck, then stepped round by thirds.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, bowedArc, carve, disc, thickArc, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { spatterdockLeaf } from "./spatterdock.ts";

const VINE = 4.4;
/** The leaf at the left, the package's spatterdock leaf at 0.84 of its size, its tip down. */
const LEAF: Placing = { k: .84, turn: 183, at: [-52, 43] };
const stem = bowedArc([-52.5, 20], [-17, 91.5], 11);
if (stem.t !== "A") throw new Error("the stalk is an arc");
const stalk = thickArc(stem.c, stem.r, VINE, stem.a0, stem.a1);

/** The shoot: a wide arc that leaves the vine at the top, then a small one that touches it from inside and turns back up. */
const WIDE: Circle = { c: [3, 63.7], r: 30 };
const CURL_R = 7;
const CURL: Circle = { c: vadd(WIDE.c, vmul(vunit(vsub([-19, 52], WIDE.c)), WIDE.r - CURL_R)), r: CURL_R };
const meets = angleOf(WIDE.c, CURL.c);
const turned = meets < 0 ? meets + 360 * DEG : meets;
const END = 425 * DEG;
const shoot: Region[] = [
  thickArc(WIDE.c, WIDE.r, VINE, 90 * DEG, turned),
  thickArc(CURL.c, CURL.r, VINE, turned - 4 * DEG, END),
  disc(vadd(CURL.c, [CURL.r * Math.cos(END), CURL.r * Math.sin(END)]), 2.4),
];

export function mitsuTsuruKohoneBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const ink = (loops: Region[], placing: Placing): void => c.fill("spatterdock", toPath(loops, placing), "evenodd");
  ink(carve([disc([0, 0], R)], [disc([0, 0], R - VINE)]), { k: 1 });
  const at = LEAF.at as V;
  for (const turn of [0, 120, 240]) {
    ink([stalk], { k: 1, turn });
    for (const part of shoot) ink([part], { k: 1, turn });
    const [cos, sin] = [Math.cos(turn * DEG), Math.sin(turn * DEG)];
    ink(spatterdockLeaf, { ...LEAF, turn: 183 + turn, at: [at[0] * cos + at[1] * sin, at[1] * cos - at[0] * sin] });
  }
}
