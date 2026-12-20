// ふせんりやう, frame 32, left page, first row, fourth cell from the right.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carveWhere, disc, inside, moved, reversedRun, rotated, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const placing = { k: 0.614 };
const turned = (loops: Region[], angle: number): Region[] => loops.map((loop) => loop.map((piece) => rotated(piece, angle * DEG)));
const shifted = (loops: Region[], offset: V): Region[] => loops.map((loop) => loop.map((piece) => moved(piece, offset)));

const GAP = 2.7;
const TIP = -2.2;

const petal = (root: number, tip: number, bow: number): Region => [
  bowedArc([root, 0], [tip, 0], bow), bowedArc([tip, 0], [root, 0], bow),
];

export function fusenRyoBuild(c: Builder): void {
  c.precision(3);
  const fill = (loops: Region[]): void => c.fill("woven-ribbon", toPath(loops, placing), "evenodd");

  const centrePetal = petal(12.5, 56, 4.35);

  // A half flower on the rim: a solid base, and pointed petals parted by white lines ruled through its centre.
  const rimCentre: V = [0, 154];
  const rimFlower = (count: number, width: number, reach: number, base: number): Region[] => {
    const step = width / (count - 1);
    const shoulder = reach * 0.55;
    const out = (r: number, degrees: number): V => [rimCentre[0] + r * Math.cos(degrees * DEG), rimCentre[1] + r * Math.sin(degrees * DEG)];
    const side = (index: number): number => -90 - width / 2 + (index - 0.5) * step;
    const petals: Region = [
      seg(rimCentre, out(shoulder, side(0))),
      ...Array.from({ length: count }, (_, index) => [
        bowedArc(out(shoulder, side(index)), out(reach, side(index + 0.5)), TIP),
        bowedArc(out(reach, side(index + 0.5)), out(shoulder, side(index + 1)), TIP),
      ]).flat(),
      seg(out(shoulder, side(count)), rimCentre),
    ];
    const lines = Array.from({ length: count - 1 }, (_, index) => thickSeg(out(base, side(index + 1)), out(reach * 0.8, side(index + 1)), GAP));

    return carveWhere([...petals, ...disc(rimCentre, base), ...disc([0, 0], 155), ...lines.flat()], (p) =>
      Math.hypot(p[0], p[1]) < 155 && (inside(petals, p) || Math.hypot(p[0] - rimCentre[0], p[1] - rimCentre[1]) < base) && !lines.some((line) => inside(line, p)));
  };
  const large = rimFlower(9, 137, 58, 12);
  const small = turned(rimFlower(7, 134, 41, 8), -45);
  // The diagonal figure: four round lobes about a round middle. The two lobes on each side of the tangent are joined, and a round bay hooks in under the first lobe of each pair.
  const lobes = ([[19, 0], [0, 19], [-19, 0], [0, -19]] as V[]).map((at) => disc(at, 11.5));
  const joins = ([[-9.5, 9.5], [9.5, -9.5]] as V[]).map((at) => disc(at, 4.3));
  const body = [...lobes, ...joins, disc([0, 0], 10.5)];
  const bays = ([[8, 11], [-8, -11]] as V[]).map((at) => disc(at, 5.6));
  const scroll = carveWhere([...body.flat(), ...bays.flat()], (p) => body.some((round) => inside(round, p)) && !bays.some((bay) => inside(bay, p)));
  const first = shifted(scroll, [-60.8, 60.8]);
  // Strike the patterned edge and draw the first parts, then repeat them clockwise.
  c.group(() => {
    fill([reversedRun(disc([0, 0], 155)), reversedRun(disc([0, 0], 151))]);
    fill([reversedRun(disc([0, 0], 11.5)), reversedRun(disc([0, 0], 4))]);
    for (let index = 0; index < 16; index += 1) {
      const angle = -index * 22.5;
      fill(turned([centrePetal], 90 + angle));
      if (index % 4 !== 0) continue;
      fill(turned(large.map(reversedRun), angle));
      fill(turned(small.map(reversedRun), angle));
      fill(turned(first.map(reversedRun), angle));
    }
  });
}
