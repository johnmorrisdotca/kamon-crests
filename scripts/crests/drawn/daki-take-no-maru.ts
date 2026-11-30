// だき竹の丸, 1892 crest book, frame 37, left page, second row, second column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, carveWhere, disc, inside, mirrored, moved, pieceStart, reversedRun, rotated, seg, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { leafLensOutline } from "../library/leaf-lens.ts";

const middle: V = [0, 0];
const paper = 1.2;
const outside = 89.8;
const insideRadius = 67.1;
const station = (radius: number, turn: number): V => [radius * Math.sin(turn * DEG), radius * Math.cos(turn * DEG)];
const diamond: V[] = [[0, 87.5], [16, 78.7], [0, 69.5], [-16, 78.7]];
const tipOpening = diamond.map((p, index) => seg(p, diamond[(index + 1) % diamond.length]));

const collar = 18.2;
const joints = [-collar, 0, collar].map((x) => thickSeg([x, -64], [x, -94], paper));
const binding = [-73, -79, -85].flatMap((y) => [-1, 1].flatMap((side) => {
  const end: V = [side * 6.2, y];
  return [thickSeg([side * collar, y], end, paper), disc(end, paper / 2)];
}));

const leafOutline = leafLensOutline(.29);
const setOut = ([x, y]: V, radius: number, turn: number): V => {
  const [dx, dy] = station(radius, turn);
  return [x + dx, y + dy];
};
const leafAt = (root: V, length: number, turn: number): Region => leafOutline.map((edge) => {
  if (edge.t !== "A") throw new Error("the bamboo lens must have two compass edges");
  const [x, y] = edge.c;
  const scaled = arcA([length * x, length * (y + .5)], length * edge.r, edge.a0, edge.a1);
  return moved(rotated(scaled, -turn * DEG), root);
});
const reflect = (regions: Region[]): Region[] => regions.map((loop) => reversedRun(loop.map(mirrored)));

function fan(at: number, from: number, step: number, count: number, length: number) {
  const root = station(72.5, at);
  const seat = disc(root, 2.1);
  const leaves = Array.from({ length: count }, (_, index) => {
    const turn = from + step * index;
    const span = index === (count - 1) / 2 ? 1.13 * length : length;
    const tip = setOut(root, .78 * span, turn);
    const vein = [thickSeg(setOut(root, .14 * span, turn), tip, paper), disc(tip, paper / 2)];
    const outline = leafAt(root, span, turn);
    const border = outline.flatMap((edge) => {
      if (edge.t !== "A") throw new Error("the bamboo lens must have two compass edges");
      return [thickArc(edge.c, edge.r, 2 * paper, edge.a0, edge.a1), disc(pieceStart(edge), paper)];
    });
    return { outline, vein, border };
  });
  return {
    seat,
    ink: carve([seat, ...leaves.map(({ outline }) => outline)], leaves.flatMap(({ vein }) => vein)),
    clear: leaves.flatMap(({ outline, border }) => [outline, ...border]),
  };
}

/** A congruent pair of broad canes meet above and are bound below. */
export function dakiTakeNoMaruBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const fans = [fan(-28, -71, -46, 3, 23), fan(-66, -66, -44, 5, 28), fan(-116, -133, -29, 5, 30)];
  const cuts = fans.flatMap(({ clear }) => [...clear, ...reflect(clear)]);
  const seats = fans.flatMap(({ seat }) => [seat, ...reflect([seat])]);
  const openings = [tipOpening, ...joints, ...binding];
  const band = carveWhere(
    [...disc(middle, outside), ...disc(middle, insideRadius), ...openings.flat(), ...cuts.flat(), ...seats.flat()],
    (p) => {
      const radius = vdist(middle, p);
      return radius < outside && radius > insideRadius &&
        !openings.some((loop) => inside(loop, p)) &&
        (seats.some((loop) => inside(loop, p)) || !cuts.some((loop) => inside(loop, p)));
    },
  );

  c.fill("bamboo", toPath(band, { k: 1 }), "evenodd");
  for (const { ink } of fans) {
    c.group(() => {
      c.fill("bamboo", toPath(ink, { k: 1 }), "evenodd");
      c.fill("bamboo", toPath(reflect(ink), { k: 1 }), "evenodd");
    });
  }
}
