// The diagonal lightning cross on frame 6 of the 1892 crest book.
import type { Builder } from "../../construct/builder.ts";
import { C0, CX, CY, R, poly } from "../../construct/geo.ts";
import type { Pt } from "../../construct/geo.ts";
import { carveWhere, seg, toPath } from "../../construct/compass.ts";
import type { Piece, V } from "../../construct/compass.ts";

// The two ruler directions are the edges of a 100-by-100 grid. The same details turn a quarter at a time in this grid.
const quarter = ([u, v]: Pt): Pt => [100 - v, u];
const onLozenge = ([u, v]: Pt, halfWidth: number, halfHeight: number): Pt => [
  CX + (u - v) * halfWidth / 100,
  CY + (u + v - 100) * halfHeight / 100,
];

// One white separation begins and ends on the ruled edge, folding around the hook and two fingers.
const CROSS_SEAM: Pt[] = [
  [0, 31], [30, 31], [30, 13], [13, 13], [13, 20], [22, 20], [22, 24], [9, 24], [9, 9],
  [55, 9], [55, 36], [51, 36], [51, 13], [46, 13], [46, 36], [42, 36], [42, 13], [34, 13], [34, 35], [0, 35],
];
const MIDDLE_HOLE: Pt[] = [[43, 43], [47, 43], [47, 47], [43, 47]];

export const sumitateJumonjiInazumaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideLine([CX - R, CY], [CX + R, CY]);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  const onSquare = (p: Pt): Pt => onLozenge(p, R, R);
  const outer: Pt[] = [[0, 0], [100, 0], [100, 100], [0, 100]];
  let cross = poly(outer.map(onSquare));
  let seam = CROSS_SEAM;
  let hole = MIDDLE_HOLE;
  for (let i = 0; i < 4; i += 1) {
    cross = cross.join(poly(seam.map(onSquare)), poly(hole.map(onSquare)));
    seam = seam.map(quarter);
    hole = hole.map(quarter);
  }
  c.fill("lightning", cross, "evenodd");
};

/**
 * A lozenge cut by white lines on a grid of six by six into four hooked pieces that turn about the middle, in a ring. The grid runs
 * along the lozenge's two sides: `u` along the side that falls to the right, `v` along the one that rises.
 */
export const itowaNiSayagataInazumaBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thin", R, 7.8);
  const [across, high] = [87, 64];
  c.guideLine([CX - R, CY], [CX + R, CY]);
  c.guideLine([CX, CY - R], [CX, CY + R]);
  c.guideCircle(C0, across);
  c.guideCircle(C0, high);
  const side = Math.hypot(across, high) / 2;
  const [step, half] = [17.6, 2.3];
  const at = (u: number, v: number): V => [((u + v) * across) / (2 * side), ((v - u) * high) / (2 * side)];
  const lattice = ([x, y]: V): V => [((x * 2 * side) / across - (y * 2 * side) / high) / 2, ((x * 2 * side) / across + (y * 2 * side) / high) / 2];
  // The top piece: a band along the upper right side, an arm down from its end, and a tooth turned in at the middle, in cells of the grid.
  const top: V[] = [[-3, 2], [-2, 2], [-1, 2], [0, 2], [1, 2], [1, 1], [1, 0], [1, -1], [0, 0]];
  const pieces = [top, top.map(([i, j]): V => [j, -i - 1]), top.map(([i, j]): V => [-i - 1, -j - 1]), top.map(([i, j]): V => [-j - 1, i])];
  const owner = (i: number, j: number): number => pieces.findIndex((cells) => cells.some(([a, b]) => a === i && b === j));
  const cellOf = (n: number): number => Math.min(2, Math.max(-3, Math.floor(n / step)));
  const end = (k: number, low: boolean): number => (k === (low ? -3 : 3) ? (low ? -side - 8 : side + 8) : k * step);
  const white = ([u, v]: V): boolean => {
    for (let k = -2; k <= 2; k += 1) {
      const row = cellOf(v);
      const col = cellOf(u);
      for (const r of [row - 1, row, row + 1].filter((n) => n >= -3 && n <= 2)) {
        if (Math.abs(u - k * step) <= half && owner(k - 1, r) !== owner(k, r) && v >= end(r, true) - half && v <= end(r + 1, false) + half) return true;
      }
      for (const q of [col - 1, col, col + 1].filter((n) => n >= -3 && n <= 2)) {
        if (Math.abs(v - k * step) <= half && owner(q, k - 1) !== owner(q, k) && u >= end(q, true) - half && u <= end(q + 1, false) + half) return true;
      }
    }

    return false;
  };
  const reach = side + 8;
  const levels = [-side, side, ...[-2, -1, 0, 1, 2].flatMap((k) => [k * step - half, k * step + half])];
  const edges: Piece[] = levels.flatMap((n) => [seg(at(n, -reach), at(n, reach)), seg(at(-reach, n), at(reach, n))]);
  pieces.forEach((_, n) => {
    const inked = (p: V): boolean => {
      const [u, v] = lattice(p);

      return Math.abs(u) <= side && Math.abs(v) <= side && !white([u, v]) && owner(cellOf(u), cellOf(v)) === n;
    };
    c.fill("lightning", toPath(carveWhere(edges, inked), { k: 1 }));
  });
};
