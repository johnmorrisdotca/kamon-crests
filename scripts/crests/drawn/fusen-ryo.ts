// ふせんりやう, frame 32, left page, first row, fourth cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carveWhere, disc, moved, reversedRun, rotated, toPath } from "../../construct/compass.ts";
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

  // The narrow perimeter is the edge of the patterned field. The half flowers grow from it.
  fill([reversedRun(disc([0, 0], 155)), reversedRun(disc([0, 0], 151))]);
  fill([reversedRun(disc([0, 0], 11.5)), reversedRun(disc([0, 0], 4))]);
  const centrePetal = petal(12.5, 56, 4.35);
  for (let index = 0; index < 16; index += 1) fill(turned([centrePetal], 90 - index * 22.5));

  const rimFlower = (at: V, count: number, width: number, reach: number, bow: number): Region[] => {
    const shoulder = reach - 7;
    const blade: Region = [
      bowedArc([6, 0], [shoulder, -bow], -2.2),
      bowedArc([shoulder, -bow], [reach, 0], -0.6),
      bowedArc([reach, 0], [shoulder, bow], -0.6),
      bowedArc([shoulder, bow], [6, 0], -2.2),
    ];
    return shifted(Array.from({ length: count }, (_, index) =>
      turned([blade], -90 - width / 2 + index * width / (count - 1))[0]), at);
  };
  const rimCentre: V = [0, 154];
  const cap = carveWhere([...disc(rimCentre, 12), ...disc([0, 0], 155)], ([x, y]) =>
    Math.hypot(x, y - rimCentre[1]) < 12 && Math.hypot(x, y) < 155);
  const large = [...cap.map(reversedRun), ...rimFlower(rimCentre, 9, 138, 59, 3.7)];
  const small = turned([...cap.map(reversedRun), ...rimFlower(rimCentre, 7, 134, 45, 3.4)], -45);
  for (let quarter = 0; quarter < 4; quarter += 1) {
    for (const loop of [...large, ...small]) fill(turned([loop], -quarter * 90));
  }

  // The four hooked arms of the diagonal figure, read from the upper left group.
  const hook: Region = [
    bowedArc([-9, 12], [-10, 22], 0.8),
    bowedArc([-10, 22], [1, 30], 4.2),
    bowedArc([1, 30], [13, 24], 4.8),
    bowedArc([13, 24], [7, 19], 2.7),
    bowedArc([7, 19], [2, 20], -1.1),
    bowedArc([2, 20], [3, 13], -2.0),
    bowedArc([3, 13], [12, 9], -2.0),
  ];
  const knot = [0, -90, -180, -270].flatMap((angle) => turned([hook], angle)[0]);
  const first = shifted(turned([knot], 13), [-59, 59]);
  for (let quarter = 0; quarter < 4; quarter += 1) fill(turned(first, -quarter * 90));
}
