// Bracken fronds from frame 15 right of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import {
  DEG, carve, carveWhere, circleCircle, disc, mirrored, onCircle, reversedRun, seg, shortArc, thickArc, thickSeg, toPath, vdist,
} from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { PAPER } from "../library/part.ts";

const uprightBracken = (): Region[] => {
  const stem = thickSeg([0, -25], [0, 7], 4.5);
  const branch = thickArc([12, 7], 12, 3.9, Math.PI, 0);
  const curl = thickArc([18.1, 7], 5.7, 3.65, 0, -215 * DEG);
  return carve([stem, disc([0, -25], 2.25), branch, curl, reversedRun(branch.map(mirrored)), reversedRun(curl.map(mirrored))], []);
};

/** The three upright fronds stand inside the scalloped bracken roundel. */
export const mitsuTachiWarabiBuild = (c: Builder): void => {
  c.precision(3);
  const rim: Region[] = [disc([0, 0], 94)];
  for (let angle = 0; angle < 360; angle += 20) rim.push(disc(onCircle([0, 0], 84, angle * DEG), 12.5));
  const dots = [31, 82, 151, 212, 270, 335].map((angle) => disc(onCircle([0, 0], 87, angle * DEG), 2.6));
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("bracken", toPath(carve(rim, [disc([0, 0], 79), ...dots]), { k: 0.985 }));
  const frond = uprightBracken();
  const places: V[] = [[0, 38], [-38, -16], [38, -16]];
  for (const at of places) c.fill("bracken", toPath(frond, { k: 0.95, at }));
};

// 花蕨, measured from its cell (frame 15, right page, third row, second column from the right) at 0.589 of a unit to a cell
// pixel, the cloud's half-width of 159.5 pixels made 94. The cell's halves and quarters are made exactly equal (rule 16).
const CLOUD: Circle[] = [
  { c: [22.5, 0], r: 71.5 }, { c: [-22.5, 0], r: 71.5 }, { c: [0, 51], r: 36 }, { c: [0, -51], r: 36 },
  { c: [41, 22.5], r: 47 }, { c: [-41, 22.5], r: 47 }, { c: [41, -22.5], r: 47 }, { c: [-41, -22.5], r: 47 },
];
const LOOP_X = 47;
const BAND = { outer: 42, inner: 34 };
const CURL_TURN = 30 * DEG;
const CURL = { at: 27, outer: 15, inner: 7 };
const HEAD = { c: [71, 7] as V, r: 6 };
const HOOK = { at: 3, turn: -41 * DEG, r: 3.5 };
const PARTING = 1.2;
const HEART = { white: 15, black: 12.5 };
const BAR = { half: 4.5, end: 36 };
const STALK = { half: 2.4, end: 32 };

/** Two fern loops, each a white band ending in two curled heads, around a black heart with white bars, in a four-lobed cloud. */
export const hanaWarabiBuild = (c: Builder): void => {
  c.precision(3);
  const curlCentre = onCircle([LOOP_X, 0], CURL.at, CURL_TURN);
  const hookCentre = onCircle(curlCentre, HOOK.at, HOOK.turn);
  const quarters = (v: V): V[] => [v, [-v[0], v[1]], [v[0], -v[1]], [-v[0], -v[1]]];
  const loops: V[] = [[LOOP_X, 0], [-LOOP_X, 0]];
  const edges: Piece[] = [
    ...CLOUD.flatMap(({ c: at, r }) => disc(at, r)),
    ...disc([0, 0], HEART.white), ...disc([0, 0], HEART.black),
    ...loops.flatMap((at) => [...disc(at, BAND.outer), ...disc(at, BAND.inner), ...disc([at[0] < 0 ? -BAR.end : BAR.end, 0], BAR.half)]),
    ...quarters(curlCentre).flatMap((at) => [...disc(at, CURL.outer), ...disc(at, CURL.inner)]),
    ...quarters(HEAD.c).flatMap((at) => disc(at, HEAD.r)),
    ...quarters(hookCentre).flatMap((at) => disc(at, HOOK.r)),
    ...[STALK.end, -STALK.end].flatMap((y) => disc([0, y], STALK.half)),
    ...[BAR.half, -BAR.half, PARTING, -PARTING].map((y) => seg([-100, y], [100, y])),
    ...[STALK.half, -STALK.half].map((x) => seg([x, -100], [x, 100])),
  ];
  const white = ([px, py]: V): boolean => {
    const x = Math.abs(px);
    const y = Math.abs(py);
    const r = Math.hypot(x, y);
    if (r < HEART.black) return false;
    if (r < HEART.white) return true;
    if ((x < STALK.half && y < STALK.end) || vdist([x, y], [0, STALK.end]) < STALK.half) return true;
    if ((y < BAR.half && x < BAR.end) || vdist([x, y], [BAR.end, 0]) < BAR.half) return true;
    const fromLoop = vdist([x, y], [LOOP_X, 0]);
    if (Math.atan2(y, x - LOOP_X) >= CURL_TURN) return fromLoop >= BAND.inner && fromLoop < BAND.outer;
    if (y < PARTING || vdist([x, y], hookCentre) < HOOK.r) return false;
    const fromCurl = vdist([x, y], curlCentre);
    return (x >= curlCentre[0] && fromCurl >= CURL.inner && fromCurl < CURL.outer) || vdist([x, y], HEAD.c) < HEAD.r;
  };
  const inCloud = (p: V): boolean => CLOUD.some(({ c: at, r }) => vdist(p, at) < r);
  c.guideCircle(C0, 96);
  c.guideLine([100, 4], [100, 196]);
  c.fill("bracken", toPath(carveWhere(edges, (p) => inCloud(p) && !white(p)).map(reversedRun), { k: 1 }), "evenodd");
};

/** Three rooted fern pairs point inwards from three curling sectors of the rim. */
export const mitsuwariWarabiBuild = (c: Builder): void => {
  c.precision(3);
  const inside = c.ring("ring-thin");
  c.guideSpokes(3);

  const centre: V = [0, 0];
  const rimWidth = 4.8;
  const rail: Circle = { c: centre, r: inside - 4.8 };
  const railAxis = rail.r - rimWidth / 2;
  const rightEnd = 41 * DEG;
  const hookRadius = 9.6;
  const hookCentre = onCircle(centre, railAxis - hookRadius, rightEnd);
  const hookEnd = rightEnd - 226 * DEG;
  const hook: Region[] = [
    thickArc(hookCentre, hookRadius, rimWidth, hookEnd, rightEnd),
    disc(onCircle(hookCentre, hookRadius, hookEnd), rimWidth / 2),
  ];
  const root: Circle = { c: [0, 83.4], r: 17.4 };
  const [left, right] = circleCircle(rail.c, rail.r, root.c, root.r).sort((a, b) => a[0] - b[0]);
  const cap: Region = [shortArc(rail, left, right), shortArc(root, right, left)];
  const band = thickArc(centre, railAxis, rimWidth, rightEnd, Math.PI - rightEnd);
  const rim = carve([band, ...hook, ...hook.map((run) => run.map(mirrored))], [disc(root.c, root.r + PAPER)]);
  const frond = uprightBracken();

  for (const turn of [0, 120, 240]) {
    c.group(() => {
      const at = onCircle(centre, 40, (90 - turn) * DEG);
      c.fill("bracken", toPath(rim, { k: 1, turn }), "evenodd");
      c.fill("bracken", toPath(frond, { k: 1.24, turn: turn + 180, at }), "evenodd");
      c.fill("bracken", toPath([cap], { k: 1, turn }), "evenodd");
    });
  }
};
