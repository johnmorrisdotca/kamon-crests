// 三つ輪宝, as the 1892 crest book draws 三ッりんぼう (frame 13, left page, third row, first column from the right): a wheel of six
// spokes in a broad ring, with six pointed knobs standing on the ring between the spokes. Each spoke runs straight from the hub and
// forks near the ring into two straight cheeks, so the six windows between the spokes are straight-sided, like hexagons, and
// a three-sided opening lies in each fork. The
// numbers are the cell's pixels from the hub's centre, y up, for the window and knob at the top.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, arcTo, carve, disc, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

/** The ring from 107 to 133 out; the hub 21.5 in radius. */
const RING = { inner: 107, outer: 133 };
const HUB = 21.5;
/** The spokes, 8 wide, at 30 degrees either side of the window; each forks 62 out into cheeks meeting the ring 8 degrees either side of the window's middle. */
const SPOKE = { half: 4, fork: 62, mouth: 8 };
/** Between a spoke's two cheeks, an opening from a point 72 out on the spoke to the ring, its sides 4 in from the windows' cheeks. */
const FORK = { apex: 72, cheek: 4 };
/** The knob: standing on the ring from 27 to either side, out to corners 31 to either side at 138, and to its point at 157. */
const KNOB: V[] = [[-27, 128], [-31, 138], [0, 157], [31, 138], [27, 128]];

const mirror = ([x, y]: V): V => [-x, y];
const polygon = (points: V[]): Region => points.map((point, i) => seg(point, points[(i + 1) % points.length]));

const window = (): Region => {
  const along: V = [Math.sin(30 * DEG), Math.cos(30 * DEG)];
  const towards: V = [-Math.cos(30 * DEG), Math.sin(30 * DEG)];
  const at = (t: number): V => [t * along[0] + SPOKE.half * towards[0], t * along[1] + SPOKE.half * towards[1]];
  const root = at(Math.sqrt(HUB ** 2 - SPOKE.half ** 2));
  const fork = at(SPOKE.fork);
  const mouth: V = [RING.inner * Math.sin(SPOKE.mouth * DEG), RING.inner * Math.cos(SPOKE.mouth * DEG)];
  return [
    seg(root, fork), seg(fork, mouth),
    arcTo({ c: [0, 0], r: RING.inner }, mouth, mirror(mouth), true),
    seg(mirror(mouth), mirror(fork)), seg(mirror(fork), mirror(root)),
    arcTo({ c: [0, 0], r: HUB }, mirror(root), root, false),
  ];
};

/** The opening in the fork of the spoke 30 degrees clockwise of the top. */
const forkWindow = (): Region => {
  const apex: V = [FORK.apex * Math.sin(30 * DEG), FORK.apex * Math.cos(30 * DEG)];
  const across = (FORK.cheek / RING.inner) / DEG;
  const onRing = (deg: number): V => [RING.inner * Math.sin(deg * DEG), RING.inner * Math.cos(deg * DEG)];
  const [near, far] = [onRing(SPOKE.mouth + across), onRing(60 - SPOKE.mouth - across)];
  return [seg(apex, far), arcTo({ c: [0, 0], r: RING.inner }, far, near, true), seg(near, apex)];
};

export const mitsuRinpoBuild = (c: Builder): void => {
  const turns = [0, 60, 120, 180, 240, 300].map((deg) => -deg * DEG);
  const turn = (region: Region, a: number): Region => region.map((piece) => rotated(piece, a));
  const windows = turns.flatMap((a) => [turn(window(), a), turn(forkWindow(), a)]);
  const knobs = turns.map((a) => turn(polygon(KNOB), a));
  c.guideCircle(C0, R);
  c.fill("dharma-wheel", toPath(carve([disc([0, 0], RING.outer), ...knobs], windows), { k: R / 158 }));
};
