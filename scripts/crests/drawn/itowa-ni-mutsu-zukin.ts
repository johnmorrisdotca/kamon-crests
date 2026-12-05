// Six hoods in a thin ring, 糸輪に六つ頭巾, struck from its cell in the 1892 crest book (frame 23, right page, row 4, third column
// from the right): six hoods about a white round, each a five-sided cap with a tab at its neck and a chin band under the tab, the
// band's two ends rising beside the tab, each with a small round eyelet.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. One hood is struck pointing up and stepped round
// the centre six times. Its sides are ruled parallel to the two lines through the centre a sixth of a turn either side of it, half
// a channel away from each, and run from the roof down to the round, so that the cap and the band lie between the same two lines.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { DEG, arcTo, carve, disc, lineCircle, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
const TURNS = [0, 60, 120, 180, 240, 300];

/** The point of a cap's roof, on the circle the motif reaches inside the ring. */
const APEX = 86;
/** The roof's corners stand on this circle, where it crosses the sides. */
const CORNER = 78;
/** The white round in the middle: the bands' inner edges are arcs of it. */
const ROUND = 37.5;
/** Half the white channel between two hoods. */
const HALF_CHANNEL = 4.5;

/** The white cut that parts the cap from the band: from the band's top to the cap's foot. */
const BAND_TOP = 54.5;
const CAP_FOOT = 59.5;
/** The tab at the cap's neck, inked to this half width and this far in; a white line this wide goes round it. */
const TAB_HALF = 10.25;
const TAB_FOOT = 47.25;
const LINE = 2.5;
/** An eyelet at each end of the band. */
const EYE: V = [18, 49.5];
const EYE_R = 3;

const mirror = (point: V): V => [-point[0], point[1]];

/** A side line: parallel to the line through the centre at 60 degrees, half a channel toward the hood. */
const sideAt = (y: number): V => [(y / 2 - HALF_CHANNEL) / Math.sin(60 * DEG), y];
const SIDE: [V, V] = [sideAt(0), sideAt(100)];

/** The hood pointing up, before the white is cut: the roof, the two sides and an arc of the round. */
const block = ((): Region => {
  const corner = lineCircle(SIDE[0], SIDE[1], [0, 0], CORNER).reduce((a, b) => (a[1] > b[1] ? a : b));
  const foot = lineCircle(SIDE[0], SIDE[1], [0, 0], ROUND).reduce((a, b) => (a[1] > b[1] ? a : b));
  const apex: V = [0, APEX];

  return [seg(apex, corner), seg(corner, foot), arcTo({ c: [0, 0], r: ROUND }, foot, mirror(foot), true), seg(mirror(foot), mirror(corner)), seg(mirror(corner), apex)];
})();

const box = (x0: number, y0: number, x1: number, y1: number): Region => {
  const corners: V[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

  return corners.map((corner, i) => seg(corner, corners[(i + 1) % 4] as V));
};

/** The white: the cut either side of the tab, the line round the tab, and the two eyelets. */
const white = ((): Region[] => {
  const wide = 60;
  const out = TAB_HALF + LINE;
  const bandFoot = TAB_FOOT - LINE;

  return [
    box(-wide, BAND_TOP, -TAB_HALF, CAP_FOOT),
    box(TAB_HALF, BAND_TOP, wide, CAP_FOOT),
    box(-out, bandFoot, -TAB_HALF, BAND_TOP),
    box(TAB_HALF, bandFoot, out, BAND_TOP),
    box(-TAB_HALF, bandFoot, TAB_HALF, TAB_FOOT),
    disc(EYE, EYE_R),
    disc(mirror(EYE), EYE_R),
  ];
})();

const hood = carve([block], white);

/** Strikes the ring and the layout, then the hood at the top, then the same hood at each other sixth of a turn. */
export const itowaNiMutsuZukinBuild = (c: Builder): void => {
  c.ring("ring-thin");
  c.guideCircle(C0, APEX);
  c.guideCircle(C0, CORNER);
  c.guideCircle(C0, ROUND);
  c.guideSpokes(6, 0, 96);
  c.guideSpokes(6, 30, 96);
  for (const turn of TURNS) c.fill("hood", toPath(hood.map((region) => region.map((piece) => rotated(piece, -turn * DEG))), PLACING), "evenodd");
};
