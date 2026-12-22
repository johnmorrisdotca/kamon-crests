// 入れ子環井筒 (ireko kan izutsu), read from its own cell in the 1892 crest book (frame 27, left page, third row, third column
// from the right): five thin curled bands end to end round the rim, five wider ones nested inside them, each bowed toward the
// middle across a joint of the rim, and an upright well frame in the middle. The bands stand at equal fifths with one joint at
// the foot. The points are in units of the page from its middle.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, thickArc, toPath } from "../../construct/compass.ts";
import type { V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { izutsuBuild } from "./families.ts";
import { curledBand } from "./quince-band.ts";

const O: V = [0, 0];
/** The rim: its bands are 4 wide, and each ends 1.2 degrees short of its joint with a round end inside it. */
const RIM = 4;
const RIM_GAP = 1.2;
const RIM_END = { far: 88.6, r: 4.6, short: 4.2 };
/** A nested band: its arc's radii, how far its arc's centre stands from the middle, and the round end where it comes to the rim. */
const BOW_OUT = 74;
const BOW_IN = 67;
const BOW_CENTRE = 131;
const BOW_END = { c: [39, 56] as V, r: 6 };
/** The well frame: half its opening, its rails' outer edges and ends, and how far its corners reach. */
const WELL = { inner: 18, outer: 34, end: 47.75 };
const WELL_REACH = 54.5;

const rimBand = carve([
  thickArc(O, R - RIM / 2, RIM, (54 + RIM_GAP) * DEG, (126 - RIM_GAP) * DEG),
  ...[54 + RIM_END.short, 126 - RIM_END.short].map((degrees) => disc([RIM_END.far * Math.cos(degrees * DEG), RIM_END.far * Math.sin(degrees * DEG)], RIM_END.r)),
], []);
const bow = curledBand({ c: O, r: BOW_OUT }, { c: O, r: BOW_IN }, BOW_END, 3, 0);

export const irekoKanIzutsuBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  for (let i = 0; i < 5; i += 1) c.fill("curled-band", toPath(rimBand, { k: 1, turn: 72 * i }));
  for (let i = 0; i < 5; i += 1) {
    const angle = 36 + 72 * i;
    c.fill("curled-band", toPath(bow, { k: 1, at: [BOW_CENTRE * Math.sin(angle * DEG), BOW_CENTRE * Math.cos(angle * DEG)], turn: angle + 180 }));
  }
  izutsuBuild(c, "well-frame", WELL_REACH, WELL);
};
