import type { Builder } from "../../construct/builder.ts";
import { WEIGHT } from "../../construct/builder.ts";
import { bowedArc, carve, disc, onPage, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Placing, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const LEAF: BookLeaf = {
  tip: 41,
  lobe: { c: [15, 8], r: 19 },
  curl: { c: [7.5, 0], r: 4.5 },
  bud: { low: 6, high: 36, half: 4.7 },
  veins: [24, 47, 70, 94, 118],
  blade: { share: 0.20, from: 4 },
};

const LEAVES: Placing[] = [
  { k: 1, at: [0, 39] },
  { k: 1, at: [37, 8], turn: 90 },
  { k: 1, at: [-37, 12], turn: -83 },
];

export function maruNiHidariHanareAoiBuild(c: Builder): void {
  c.precision(4);
  c.guideCircle(C0, R);
  const hair = WEIGHT.hair;
  c.ring("ring-medium", R, 11);

  const leaf = bookLeaf(LEAF, hair);
  const lobes = LEAVES.flatMap((placing) => leaf.lobes.map(({ c: centre, r }) => {
    const [x, y] = onPage(centre, placing);
    return disc([x - 100, 100 - y], r + hair);
  }));

  const leftFoot: V = [-45, -67];
  const rightFoot: V = [45, -67];
  const rightRoot: V = [38, 9];
  const leftRoot: V = [-38, 13];
  const rightBranch: V = [5, -9];
  const leftBranch: V = [-5, -11];
  const rightStem: V = [5, 40];
  const leftStem: V = [-5, 40];
  const body = [seg(leftFoot, rightFoot),
    bowedArc(rightFoot, rightRoot, 26), bowedArc(rightRoot, rightBranch, -8),
    seg(rightBranch, rightStem), seg(rightStem, leftStem), seg(leftStem, leftBranch),
    bowedArc(leftBranch, leftRoot, -8), bowedArc(leftRoot, leftFoot, 26)];
  const seam = thickSeg([5, -71], [5, 41], hair);
  c.fill("hollyhock", toPath(carve([body], [seam, ...lobes]), { k: 1 }), "evenodd");
  for (const placing of LEAVES) fillBookLeaf(c, leaf, placing);
}
