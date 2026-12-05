import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, onCircle, rotated, seg, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf, lobeDiscs } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const aoiPosition = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

/**
 * 三ッつるあふひ (frame 36, left page, fourth row, second column from the right), in hundredths of the leaf tips' reach: the leaf's tip
 * 56 above the point between its curls, a lobe of radius 25, five blades a side, and that point 44 from the middle.
 */
const LEAF: BookLeaf = { tip: 56, lobe: { c: [20, 2], r: 25 }, curl: { c: [8.3, 0], r: 6 }, bud: { low: 7, high: 50, half: 6 }, veins: [16, 48, 70, 92, 114], blade: { share: 0.22, from: 6 } };
const OUT = 44;
const K = R / (OUT + LEAF.tip);
/** The leaves either side of a tendril, in degrees from it. */
const BESIDE = [-60, 60];
/** The round middle, and the stalk: two lines from a point 7 out on the leaf's line, 40 degrees either side of it, up to the lobes. */
const MIDDLE = 14;
const STALK_FOOT = 7;
const STALK_SPREAD = 40 * DEG;
/**
 * The tendril, set out pointing up, on the page's scale: one band 7 wide. It leaves the middle on a long arc of radius 120 that
 * touches the scroll, a circle of radius 17 about (-5, 75), 25 degrees below its level line; the scroll carries it up and over to
 * 188 degrees, where a circle of radius 7 touches it inside and turns it in under itself, round to 30 degrees below its own level
 * line, where a knob of radius 6 touches the band's outer edge and ends it.
 */
const BAND = 7;
const SCROLL = { c: [-5, 75] as V, r: 17 };
const STRETCH = 120;
const STRETCH_AT = -25 * DEG;
const TURN_IN = { r: 7, at: 188 * DEG };
const KNOB = { r: 6, at: -30 * DEG };
/** The long arc starts 8 out on the tendril's line, inside the middle. */
const FOOT = 8;

export function mitsuTsuruAoiBuild(c: Builder): void {
  // Four places: the short arcs between the blades' white lines need them to keep their centres.
  c.precision(4);
  c.guideCircle(C0, R);
  const parts = bookLeaf(LEAF, WEIGHT.hair / K);
  const lobes = (turn: number): Region[] => lobeDiscs(parts, OUT, K, WEIGHT.hair).map((region) => region.map((piece) => rotated(piece, -turn * DEG)));

  const long = onCircle(SCROLL.c, SCROLL.r + STRETCH, STRETCH_AT);
  const foot = Math.atan2(FOOT - long[1], -Math.sqrt(STRETCH * STRETCH - (FOOT - long[1]) ** 2));
  const inner = onCircle(SCROLL.c, SCROLL.r - TURN_IN.r, TURN_IN.at);
  const knob = onCircle(inner, TURN_IN.r + BAND / 2 - KNOB.r, KNOB.at);
  const tendril = carve([
    thickArc(long, STRETCH, BAND, STRETCH_AT + Math.PI, foot + 2 * Math.PI),
    thickArc(SCROLL.c, SCROLL.r, BAND, STRETCH_AT, TURN_IN.at),
    thickArc(inner, TURN_IN.r, BAND, TURN_IN.at, KNOB.at + 2 * Math.PI),
    disc(knob, KNOB.r),
  ], lobes(BESIDE[0]).concat(lobes(BESIDE[1])));

  // The stalk is the space between its two lines from where they cross up to a white line short of the lobes.
  const top = OUT * K;
  const side = (x: number): V => [x * Math.tan(STALK_SPREAD) * (top - STALK_FOOT), top];
  const stalk = carve([[seg([0, STALK_FOOT], side(1)), seg(side(1), side(-1)), seg(side(-1), [0, STALK_FOOT])]], lobes(0));

  for (const turn of [0, 120, 240]) {
    c.fill("hollyhock", toPath(stalk, { k: 1, turn }));
    fillBookLeaf(c, parts, { k: K, at: aoiPosition(turn, OUT * K), turn });
    c.fill("hollyhock", toPath(tendril, { k: 1, turn: turn + 60 }), "evenodd");
  }
  c.fill("hollyhock", toPath([disc([0, 0], MIDDLE)], { k: 1 }));
}
