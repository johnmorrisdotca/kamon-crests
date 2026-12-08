// ふせんりやう, frame 32, left page, first row, fourth cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, disc, moved, reversedRun, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const placing = { k: 0.614 };
const turned = (loops: Region[], angle: number): Region[] => loops.map((loop) => loop.map((piece) => rotated(piece, angle * DEG)));
const shifted = (loops: Region[], offset: V): Region[] => loops.map((loop) => loop.map((piece) => moved(piece, offset)));

const petal = (root: number, tip: number, bow: number): Region => [
  bowedArc([root, 0], [tip, 0], bow), bowedArc([tip, 0], [root, 0], bow),
];

export function fusenRyoBuild(c: Builder): void {
  c.precision(3);
  const fill = (loops: Region[]): void => c.fill("woven-ribbon", toPath(loops, placing), "evenodd");

  const centrePetal = petal(12.5, 56, 4.35);

  const rimFlower = (at: V, count: number, width: number, reach: number, bow: number): Region[] => {
    const blade = petal(7, reach, bow);
    return shifted(Array.from({ length: count }, (_, index) =>
      turned([blade], -90 - width / 2 + index * width / (count - 1))[0]), at);
  };
  const large = rimFlower([0, 148], 9, 153, 54, 3.2);
  const small = turned(rimFlower([0, 148], 7, 148, 35, 2.8), -45);

  // The four hooked arms of the diagonal figure, read from the upper left group.
  const hook: Region = [
    bowedArc([-4, 8], [-4, 20], 1.4),
    bowedArc([-4, 20], [7, 29], 4.5),
    bowedArc([7, 29], [17, 20], 5),
    bowedArc([17, 20], [11, 17], 2.2),
    bowedArc([11, 17], [6, 14], -2.5),
    bowedArc([6, 14], [8, 4], -2.1),
  ];
  const knot = [0, -90, -180, -270].flatMap((angle) => turned([hook], angle)[0]);
  const first = shifted([knot], [-57, 63]);

  // Set the perimeter and each original part in place, then build the copies clockwise.
  c.group(() => {
    fill([reversedRun(disc([0, 0], 155)), reversedRun(disc([0, 0], 151))]);
    fill([reversedRun(disc([0, 0], 11.5)), reversedRun(disc([0, 0], 4))]);
    fill(turned([centrePetal], 90));
    fill(large);
    fill(small);
    fill(first);
    for (let index = 1; index < 16; index += 1) {
      const angle = -index * 22.5;
      fill(turned([centrePetal], 90 + angle));
      if (index % 4 === 0) {
        fill(turned(large, angle));
        fill(turned(small, angle));
        fill(turned(first, angle));
      }
    }
  });
}
