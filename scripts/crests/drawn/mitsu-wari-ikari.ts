import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcTo, carveWhere, disc, inside, lineLine, onCircle, rotated, seg, toPath, vdist, vsub } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "anchor";
const white = 2;
const inner = 90;
const eye: V = onCircle([0, 0], 89, 267 * DEG);
const tip: V = [-37.5, 5.9];

function bisector(a: V, b: V): [V, V] {
  const mid: V = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return [mid, [mid[0] - b[1] + a[1], mid[1] + b[0] - a[0]]];
}

/** An edge from `from` through `via` to the first of `to`, then on to each next point along an arc that leaves the last without a corner. */
export function flow(from: V, via: V, to: V[]): Piece[] {
  const centre = lineLine(...bisector(from, via), ...bisector(via, to[0]));
  const left = (via[0] - from[0]) * (to[0][1] - from[1]) - (via[1] - from[1]) * (to[0][0] - from[0]) > 0;
  const first = arcTo({ c: centre, r: vdist(centre, from) }, from, to[0], left);
  if (first.t !== "A") throw new Error("An edge starts on an arc");
  const edge: Piece[] = [first];
  let heading = first.a1 + Math.sign(first.a1 - first.a0) * Math.PI / 2;
  for (let i = 1; i < to.length; i += 1) {
    const chord = vsub(to[i], to[i - 1]);
    let turn = angleOf([0, 0], chord) - heading;
    while (turn > Math.PI) turn -= 2 * Math.PI;
    while (turn < -Math.PI) turn += 2 * Math.PI;
    const radius = Math.hypot(...chord) / (2 * Math.sin(Math.abs(turn)));
    const side = heading + Math.sign(turn) * Math.PI / 2;
    edge.push(arcTo({ c: onCircle(to[i - 1], radius, side), r: radius }, to[i - 1], to[i], turn > 0));
    heading += 2 * turn;
  }
  return edge;
}

const flukes: Region = [
  ...flow(tip, [-25, -3.5], [[-19, -20], [-23, -46], [-46.5, -63.7]]),
  ...flow([-46.5, -63.7], [-31, -62.3], [[-17, -55], [-6.5, -26], [-15.4, 0.5]]),
  ...flow([-15.4, 0.5], [-5, -9.5], [[2, -21], [3.5, -54], [-18, -80]]),
  seg([-18, -80], [-25, -100]),
  seg([-25, -100], [-95, -55]),
  seg([-95, -55], [-80, -46]),
  ...flow([-80, -46], [-66, -46.8], [[-56, -45.5], [-34, -29], tip]),
];

const field = disc([0, 0], inner - white);
const guard = disc(eye, 17 + white);
const arms = carveWhere([...flukes, ...field, ...guard], (p) => inside(flukes, p) && inside(field, p) && !inside(guard, p));

const turned = (region: Region, turn: number): Region => region.map((piece) => rotated(piece, -turn * DEG));
const rim = [disc([0, 0], 96), disc([0, 0], inner)];
const eyes = [0, 120, 240].map((turn) => [turned(disc(eye, 17), turn), turned(disc(eye, 11.5), turn)]);
const frame = carveWhere([...rim.flat(), ...eyes.flat(2)], (p) => inside(rim[0], p) && (!inside(rim[1], p) || eyes.some(([outer, opening]) => inside(outer, p) && !inside(opening, p))));

export const mitsuWariIkariBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, inner);
  c.fill(motif, toPath(frame, { k: 1 }), "evenodd");
  for (const turn of [0, 120, 240]) c.group(() => c.fill(motif, toPath(arms, { k: 1, turn }), "evenodd"));
};
