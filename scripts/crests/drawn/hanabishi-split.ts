// The split flower lozenge in the 1892 book: two half flowers face each other inside one lozenge. Coordinates are the page's, from its middle.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { DEG, carveWhere, circleThrough, disc, inside, mirrored, reversedRun, seg, shortArc, thickSeg, toPath, vadd, vdist, vmul, vsub } from "../../construct/compass.ts";
import type { Circle, Region, V } from "../../construct/compass.ts";
import { PAPER } from "../library/part.ts";

const HIGH = 66;
const AT: V = [0, HIGH];
const SIDE: V = [R, 0];
const HEART = 11;
const SECTOR = 28 * DEG;
const STAMEN = 41;
const SIDE_STAMEN = 29;
const SIDE_LEAN = 43 * DEG;

const dot = (a: V, b: V): number => a[0] * b[0] + a[1] * b[1];
const inLozenge = ([x, y]: V): boolean => Math.abs(x) / R + Math.abs(y) / HIGH < 1;
const lozenge: Region = [seg(AT, SIDE), seg(SIDE, [0, -HIGH]), seg([0, -HIGH], [-R, 0]), seg([-R, 0], AT)];

const halfFlower = (): Region[] => {
  const sin = Math.sin(SECTOR);
  const cos = Math.cos(SECTOR);
  const lobes: Circle[] = [{ c: AT, r: 55 }, { c: [0, 11], r: 10 },
    { c: [-17, 18], r: 10 }, { c: [17, 18], r: 10 }];
  const flank = (side: 1 | -1, edge: 1 | -1): Region[number] => {
    const foot: V = [edge * side * PAPER / 2 / cos, HIGH];
    return seg(foot, vadd(foot, [side * 90 * sin, -90 * cos]));
  };
  const clear = (p: V): boolean => vdist(AT, p) > HEART + PAPER;
  const middle = carveWhere(
    [...lobes.flatMap(({ c, r }) => disc(c, r)), flank(1, -1), flank(-1, -1), ...disc(AT, HEART + PAPER), ...thickSeg(AT, [0, HIGH - STAMEN], PAPER)],
    (p) => {
      const [x, y] = p;
      return (HIGH - y) * sin - Math.abs(x) * cos > PAPER / 2 && clear(p) &&
        lobes.some(({ c, r }) => vdist(c, p) < r) && !(Math.abs(x) < PAPER / 2 && y > HIGH - STAMEN);
    },
  );

  // Two curved closures and a short ruled run carry the side petal to the lozenge tip.
  const shoulder: V = [25, 20];
  const firstCut: V = [55, 10];
  const secondCut: V = [75, 3];
  const scallops = [
    shortArc(circleThrough(shoulder, firstCut, 31, [45, 44]), shoulder, firstCut),
    shortArc(circleThrough(firstCut, secondCut, 23, [73, 27]), firstCut, secondCut),
    seg(secondCut, SIDE),
  ];
  const lowerEdge = [...scallops, seg(SIDE, AT), seg(AT, [0, shoulder[1]]), seg([0, shoulder[1]], shoulder)];
  const ray: V = [Math.sin(SIDE_LEAN), -Math.cos(SIDE_LEAN)];
  const stamen = thickSeg(AT, vadd(AT, vmul(ray, SIDE_STAMEN)), PAPER);
  const right = carveWhere(
    [...lozenge, flank(1, 1), ...disc(AT, HEART + PAPER), ...lowerEdge, ...stamen],
    (p) => {
      const from = vsub(p, AT);
      return inLozenge(p) && from[0] * cos + from[1] * sin > PAPER / 2 && clear(p) && inside(lowerEdge, p) &&
        !(Math.abs(from[0] * ray[1] - from[1] * ray[0]) < PAPER / 2 && dot(from, ray) < SIDE_STAMEN);
    },
  );
  const cap = carveWhere([...disc(AT, HEART), ...lozenge], (p) => vdist(AT, p) < HEART && inLozenge(p));

  return [...middle, ...right, ...right.map((loop) => reversedRun(loop.map(mirrored))), ...cap].map(reversedRun);
};

export function wariHanabishiBuild(c: Builder): void {
  c.precision(3);
  const flower = halfFlower();
  c.guideCircle(C0, R);
  c.guideCircle(C0, HIGH);
  c.guideLine([100, 4], [100, 196]);
  c.guideLine([4, 100], [196, 100]);
  c.guidePath(toPath([lozenge], { k: 1 }));
  c.fill("flower-lozenge", toPath(flower, { k: 1 }), "evenodd");
  c.fill("flower-lozenge", toPath(flower, { k: 1, turn: 180 }), "evenodd");
}
