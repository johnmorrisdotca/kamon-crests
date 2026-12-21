// 生のあさの葉くづし (生の麻の葉崩し), frame 35 of the 1892 crest book: six saw-toothed leaves round a small disc, each with a vein down
// its middle, and a line between each leaf and the next. The print is in outline; the leaves and the disc are filled and its
// inner lines are white.
//
// The frame: the centre at (0, 0), x to the right, y up, in the page's own units. One leaf is ruled pointing up and turned six times.
import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { DEG, carveWhere, disc, rotated, seg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

/**
 * Half a leaf, right of its vein: `join` is how far out the leaf's edge leaves its neighbour's, on the line halfway between them;
 * `teeth` are the three tooth points [across, along], each cut back under the point to a notch `notch` further in and back.
 * `ring` is the middle of the print's small circle and `vein` where the vein ends.
 */
export const NAMA_ASA = { ring: 9, join: 54, teeth: [[27.5, 57], [21, 69.5], [14.5, 82]], notch: [7.5, 3], vein: 84, white: WEIGHT.thread } as const;

export function namaNoAsaNoHaKuzushiBuild(c: Builder): void {
  const s = NAMA_ASA;
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, s.join);
  const half = s.white / 2;
  const far = 300;
  const start: V = [s.join * Math.sin(30 * DEG), s.join * Math.cos(30 * DEG)];
  // The long edges of the teeth, each from the notch below it (or from where the leaves part) to its point, and the last to the tip.
  const feet: V[] = [start, ...s.teeth.map(([across, along]): V => [across - s.notch[0], along - s.notch[1]])];
  const heads: V[] = [...s.teeth.map(([across, along]): V => [across, along]), [0, R]];
  const outline: V[] = [[0, 0], ...feet.flatMap((foot, i): V[] => [foot, heads[i] as V])];
  const within = (across: number, along: number): boolean => {
    let odd = false;
    outline.forEach((a, i) => {
      const b = outline[(i + 1) % outline.length] as V;
      if (a[1] > along !== b[1] > along && across < a[0] + ((b[0] - a[0]) * (along - a[1])) / (b[1] - a[1])) odd = !odd;
    });
    return odd;
  };
  const inLeaf = (p: V): boolean => {
    const [across, along] = [Math.abs(p[0]), p[1]];
    if (!within(across, along)) return false;
    if (Math.hypot(across, along) < s.ring + half) return false;
    if (across * Math.cos(30 * DEG) - along * Math.sin(30 * DEG) > -half) return false;
    return !(across < half && along < s.vein);
  };
  const low: V = [(feet[0] as V)[0] - ((heads[0] as V)[0] - (feet[0] as V)[0]), (feet[0] as V)[1] - ((heads[0] as V)[1] - (feet[0] as V)[1])];
  const pieces: Piece[] = [
    ...disc([0, 0], s.ring + half),
    seg([-far, s.vein], [far, s.vein]),
    ...[1, -1].flatMap((k): Piece[] => {
      const along: V = [k * Math.sin(30 * DEG), Math.cos(30 * DEG)];
      const from: V = [-k * half * Math.cos(30 * DEG), half * Math.sin(30 * DEG)];
      return [
        seg([k * half, 0], [k * half, far]),
        seg([from[0] - along[0] * far, from[1] - along[1] * far], [from[0] + along[0] * far, from[1] + along[1] * far]),
        ...heads.map((head, i) => seg([k * (i === 0 ? low : (feet[i] as V))[0], (i === 0 ? low : (feet[i] as V))[1]], [k * head[0], head[1]])),
        ...s.teeth.map(([across, along]) => seg([k * across, along], [k * (across - s.notch[0]), along - s.notch[1]])),
      ];
    }),
  ];
  const leaf = carveWhere(pieces, inLeaf);
  const turned = (regions: Region[], angle: number): Region[] => regions.map((loop) => loop.map((edge) => rotated(edge, angle * DEG)));
  for (const angle of [0, -60, -120, -180, -240, -300]) c.fill("hemp-foliage", toPath(turned(leaf, angle), { k: 1 }), "evenodd");
  c.fill("hemp-foliage", toPath([disc([0, 0], s.ring - half)], { k: 1 }), "evenodd");
}
