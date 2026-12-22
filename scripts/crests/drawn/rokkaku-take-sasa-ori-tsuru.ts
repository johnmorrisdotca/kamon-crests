// 六角竹ささ折つる, frame 37, left page, first row, third cell from the right.
// Measurements are in the cell's pixels, x to the right and y down, about the middle of the hexagon.
import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, seg, thickSeg, vadd, vmul, vsub } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";

const K = 95 / 171;
const LINE = PAPER / K;
const point = ([x, y]: V): V => [x, -y];
const across = ([x, y]: V): V => [-x, y];
const bamboo = "bamboo";
const sasa = "bamboo-grass";

const ruled = (a: V, b: V): Region => thickSeg(point(a), point(b), LINE);
const outline = (corners: V[]): Region => corners.map((corner, index) => seg(point(corner), point(corners[(index + 1) % corners.length])));

/**
 * One cut length of cane from its four corners: the outer edge from end to end, then the inner edge back.
 * Each flute is ruled along it between two fractions of its length, at a fraction of its width; `face` rules the cut end across it.
 */
function cane(corners: V[], flutes: [number, number, number][], face?: number): Region[] {
  const [a, b, c, d] = corners;
  const at = (along: number, over: number): V => {
    const outer = vadd(a, vmul(vsub(b, a), along));
    const inner = vadd(d, vmul(vsub(c, d), along));

    return vadd(outer, vmul(vsub(inner, outer), over));
  };
  const lines = flutes.map(([from, to, over]) => ruled(at(from, over), at(to, over)));

  return carve([outline(corners)], face === undefined ? lines : [...lines, ruled(at(face, -.1), at(face, 1.1))]);
}

/** A closed shape from corner to corner; each corner carries how far the edge leaving it bows outward. */
function blade(corners: [V, number][], lines: Region[] = []): Region[] {
  return carve([corners.map(([corner, bow], index) => bowedArc(point(corner), point(corners[(index + 1) % corners.length][0]), bow))], lines);
}

// The three lengths of cane on the right, from the top; the three on the left are their mirror images.
const UPPER: V[] = [[5, -156], [146, -77], [88, -53], [5, -100]];
const SIDE: V[] = [[151, -70], [151, 78], [94, 62], [94, -47]];
const LOWER: V[] = [[143, 86], [5, 156], [5, 106], [95, 70]];
const UPPER_FLUTES: [number, number, number][] = [[.22, .52, .48], [.16, .46, .72]];
const SIDE_FLUTES: [number, number, number][] = [[.42, .8, .38], [.4, .78, .62]];
const LOWER_FLUTES: [number, number, number][] = [[.42, .8, .4], [.3, .8, .68]];
const FACE = .1;

const hexagon = [
  ...cane(UPPER, UPPER_FLUTES, 1 - FACE),
  ...cane(SIDE, SIDE_FLUTES),
  ...cane(LOWER, LOWER_FLUTES, 1 - FACE),
  ...cane(LOWER.map(across), LOWER_FLUTES, FACE),
  ...cane(SIDE.map(across), SIDE_FLUTES, FACE),
  ...cane(UPPER.map(across), UPPER_FLUTES, FACE),
];

// The short cane that stands inside, the leaf folded over its top, and a leaf on a short stalk either side of it.
const standing = carve([outline([[-8, 17], [35, 10], [42, 103], [-8, 103]])], [ruled([19, 22], [20, 93])]);
const folded = blade([[[35, 8], 2], [[-60, 26], 0], [[-6, 0], 0]]);
const flap = blade([[[-58, 27], 0], [[-23, -12], 0], [[-4, 2], 0]]);
const leftStalk = blade([[[-38, 62], 0], [[-23, 52], 0], [[-12, 61], 0], [[-12, 79], 0]]);
const rightStalk = blade([[[46, 67], 0], [[52, 61], 0], [[72, 62], 0], [[46, 83], 0]]);
const leftLeaf = blade([[[-87, 68], 0], [[-69, 44], 4], [[-23, 54], 2]], [ruled([-78, 66], [-60, 46])]);
const rightLeaf = blade([[[42, 61], 0], [[55, 37], 6], [[140, 55], 2]], [ruled([49, 50], [120, 54])]);

/** Six cut lengths of bamboo set as a hexagon, round a short cane with a leaf folded over its top and a bamboo-grass leaf either side. */
export function rokkakuTakeSasaOriTsuruBuild(c: Builder): void {
  c.precision(3);
  layerParts(c, () => {
    fillPart(c, bamboo, hexagon, { k: K });
    fillPart(c, sasa, leftStalk, { k: K });
    fillPart(c, sasa, rightStalk, { k: K }, PAPER);
    fillPart(c, sasa, leftLeaf, { k: K }, PAPER);
    fillPart(c, sasa, rightLeaf, { k: K }, PAPER);
    fillPart(c, bamboo, standing, { k: K }, PAPER);
    fillPart(c, sasa, folded, { k: K }, PAPER);
    fillPart(c, sasa, flap, { k: K }, PAPER);
  }, true);
}
