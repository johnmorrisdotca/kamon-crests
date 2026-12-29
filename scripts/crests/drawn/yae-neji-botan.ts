// 牡丹, frame 10 of the 1891 book, right page.
import type { Builder } from "../../construct/builder.ts";
import {
  DEG, bowedArc, carve, disc, rotated, thickArc, toPath,
} from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

type Arc = Extract<Piece, { t: "A" }>;
type Vein = [V, V, number];

const origin: V = [0, 0];
const turn = 72 * DEG;
const root: V = [-14, 6];
const junction: V = [-42, 50];
const crown: V = [8, 82.5];

const front: V[] = [
  junction, [-34, 62], [-22, 71], [-14, 80], [-4, 85], crown,
  [17, 84], [26, 79], [30, 69],
];
const frontBows = [1.4, 0.5, 0.5, 1.1, 0.9, 0.6, 1.4, 0.55, 1.4];
const back: V[] = [
  [-81, 49], [-73, 58], [-69, 66], [-61, 69], [-49, 79],
  [-33, 79], [-24, 82], front[3],
];
const backBows = [2.4, 1.2, 0.75, 0.6, 1.1, 0.5, 0.7, 0.75];

const frontVeins: Vein[] = [
  [[-13, 14], [-28, 62], 6.5],
  [[-7, 17.5], [-17.5, 68], 5.6],
  [[-1, 19], [-4.5, 75], 5.2],
  [[1.5, 25], [8, 74], 3.9],
  [[8, 38], [19, 67], 2.3],
  [[18, 49], [27, 61], 1.15],
];
const backVeins: Vein[] = [
  [[-69, 45.5], [-74, 53.5], 0.6],
  [[-62.5, 49.5], [-65.5, 60], 0.6],
  [[-53.5, 54.5], [-54, 65.5], 0.65],
  [[-44, 56.5], [-44, 72], 0.7],
  [[-34.5, 62], [-34, 74.5], 0.6],
];

function rotatePoint([x, y]: V, angle: number): V {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x * cos - y * sin, x * sin + y * cos];
}

function scallops(points: V[], bows: number[]): Arc[] {
  return bows.map((bow, i) => bowedArc(points[i], points[i + 1], bow) as Arc);
}

function stroke(arc: Arc, width: number, extension = 0): Region {
  const extra = extension / arc.r;
  const start = Math.min(arc.a0, arc.a1) - extra;
  const end = Math.max(arc.a0, arc.a1) + extra;
  return thickArc(arc.c, arc.r, width, start, end);
}

export function yaeNejiBotanBuild(c: Builder): void {
  const rim = scallops([...front, rotatePoint(junction, -turn)], frontBows);
  const rear = scallops([rotatePoint(crown, turn), ...back], backBows);
  const edge = [...rear, ...rim.slice(3, 5)];
  const overlap = bowedArc(root, junction, 8.25) as Arc;
  const cuts: Region[] = [stroke(overlap, 2), disc(junction, 1)];

  for (const i of [0, 1, 2, 5, 6, 7, 8]) {
    cuts.push(stroke(rim[i], 2, i === 2 || i === 5 ? 2 : 0));
  }
  for (const i of [1, 2, 6, 7, 8]) {
    cuts.push(disc(front[i], 1));
  }
  for (const [from, to, bow] of [...frontVeins, ...backVeins]) {
    cuts.push(stroke(bowedArc(from, to, bow) as Arc, 1.6));
  }

  const outline: Region = [];
  const white: Region[] = [disc(origin, 16.5)];
  for (let i = 0; i < 5; i++) {
    const angle = -i * turn;
    outline.push(...edge.map(piece => rotated(piece, angle)));
    for (const cut of cuts) {
      white.push(cut.map(piece => rotated(piece, angle)));
    }
  }

  const ink = carve([outline], white);
  ink.push(disc(origin, 14.5));
  c.precision(3);
  c.fill("peony", toPath(ink, { k: 1 }), "evenodd");
}
