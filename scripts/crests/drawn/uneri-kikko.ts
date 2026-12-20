import type { Builder } from "../../construct/builder.ts";
import { RING_GAP } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, onCircle, onPage, seg, toPath, vdist } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";

// うねりきつかう, frame 41 R r4c1, in the layout's own units (y up): a shell is a point-up hexagon of radius 46 with a round hole
// of 30, its centre 20 from the crest's, open 6 either side of its outer corner. The white where a shell passes under the next is 1.5.
export const UNERI_KIKKO = { shell: 46, hole: 30, out: 20, mouth: 6, white: 1.5 } as const;

const corners = (centre: V, radius: number): V[] => Array.from({ length: 6 }, (_, i) => onCircle(centre, radius, (90 - 60 * i) * DEG));
const sides = (centre: V, radius: number): Piece[] => corners(centre, radius).map((corner, i, all) => seg(corner, all[(i + 1) % 6]));
const within = (centre: V, apothem: number, p: V): boolean =>
  [0, 60, 120, 180, 240, 300].every((a) => (p[0] - centre[0]) * Math.cos(a * DEG) + (p[1] - centre[1]) * Math.sin(a * DEG) <= apothem);

/** Three open shells, each over the one before it and under the next, clockwise, at both of their crossings. */
export function uneriKikkoBuild(c: Builder): void {
  const { shell, hole, out, mouth, white } = UNERI_KIKKO;
  const apothem = shell * Math.cos(30 * DEG);
  const top: V = [0, out];
  const next: V = onCircle([0, 0], out, -30 * DEG);
  const reach = Math.hypot(mouth, out + shell - mouth * Math.tan(30 * DEG));
  const k = (c.ring("ring-thin") - RING_GAP) / reach;

  const outlines: Piece[] = [
    ...sides(top, shell),
    ...disc(top, hole),
    seg([-mouth, out], [-mouth, out + shell + 2]),
    seg([mouth, out], [mouth, out + shell + 2]),
    ...sides(next, shell + white / Math.cos(30 * DEG)),
    ...disc(next, hole - white),
  ];
  const unit = carveWhere(outlines, (p) =>
    within(top, apothem, p) && vdist(p, top) > hole && !(Math.abs(p[0]) < mouth && p[1] > out)
    && !(within(next, apothem + white, p) && vdist(p, next) > hole - white));

  c.stepRound(shell * k, onPage(top, { k }));
  c.guideCircle(onPage(top, { k }), hole * k);
  c.gapCircle(onPage(next, { k }), (hole - white) * k);
  for (const turn of [0, 120, 240]) c.fill("tortoise-shell", toPath(unit, { k, turn }));
}
