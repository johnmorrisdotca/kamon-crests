// The front-facing plum blossom, broken, 向こう梅崩し, struck from its cell in the 1892 crest book (frame 25, right page, row 3,
// first column from the right): five pointed petals drawn as bands round a large ring of rays.
//
// The frame: the disc's centre at (0, 0), x to the right, y up, in the page's own units. One petal is struck pointing up and
// stepped round the centre five times. Every compass width is a whole number. The rings and the rays are 2 wide.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carve, circleCircle, disc, nearest, onCircle, rotated, thickSeg, toPath } from "../../construct/compass.ts";
import type { Circle, Placing, Region, V } from "../../construct/compass.ts";

const GAP = 2;
const PLACING: Placing = { k: 1 };
const CENTRE: V = [0, 0];
const TURNS = [0, 72, 144, 216, 288];

/** The petal that points up is what two equal circles share; this is the circle its right-hand side lies on. */
const SIDE: Circle = { c: [-40, 33], r: 73 };
/** The band a petal is drawn as is this wide. */
const BAND = 8;
/** The large circle is a ring between these two radii, and the small circle in its middle a ring between these two. */
const DISC = 45;
const HEART = 12;
/** The rays: how many, and how far from the centre each begins and ends. */
const RAYS = 32;
const RAY_FROM = 18;
const RAY_TO = 37;

/** What two equal circles share, the circles being a given one and its mirror in the upright axis. */
const lens = (side: Circle): Region => {
  const other: Circle = { c: [-side.c[0], side.c[1]], r: side.r };
  const tips = circleCircle(side.c, side.r, other.c, other.r);
  const top = nearest(tips, [0, 200]);
  const foot = nearest(tips, [0, -200]);

  return [arcTo(side, foot, top, true), arcTo(other, top, foot, true)];
};
const stepped = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));

/** Strikes the five petals as one band with the large ring, then the small ring in the middle, then the rays. */
export const mukoUmeKuzushiBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.guideSpokes(5, 90, 96);
  const outer = TURNS.map((turn) => stepped(lens(SIDE), turn));
  const inner = TURNS.map((turn) => stepped(lens({ c: SIDE.c, r: SIDE.r - BAND }), turn));
  const rays = Array.from({ length: RAYS }, (_, i): Region => {
    const toward = (90 - (i * 360) / RAYS) * DEG;

    return thickSeg(onCircle(CENTRE, RAY_FROM, toward), onCircle(CENTRE, RAY_TO, toward), GAP);
  });
  const windows = inner.flatMap((window) => carve([window], [disc(CENTRE, DISC + GAP)]));
  c.fill("plum", toPath(carve([...outer, disc(CENTRE, DISC + GAP)], [disc(CENTRE, DISC), ...windows]), PLACING));
  c.fill("plum", toPath(carve([disc(CENTRE, HEART + GAP)], [disc(CENTRE, HEART)]), PLACING));
  c.fill("plum", toPath(carve(rays, []), PLACING));
};
