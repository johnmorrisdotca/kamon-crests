import { carve, disc, pieceEnd, pieceStart, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface FlowerOptions extends PartOptions {
  /** A curved line under the heart, five veins from the heart, or false for a plain flower. Defaults to the curved line. */
  mark?: "curve" | "veins" | false;
  /** The side-to-side reach as a share of the standard flower's, for a narrower flower. Defaults to 1. */
  width?: number;
}

const tips: V[] = [[0, 1], [1.47, .22], [.97, -.853], [-.97, -.853], [-1.47, .22]];
const right: V[] = [tips[0], [.62, .5], tips[1], [.85, -.265], tips[2], [0, -.53]];
const corners = [...right, ...right.slice(1, -1).reverse().map(([x, y]): V => [-x, y])];
const bend = { c: [0, .68] as V, r: .9 };

function star(width: number): Region {
  const placed = corners.map(([x, y]): V => [x * width, y]);

  return placed.map((corner, index) => seg(corner, placed[(index + 1) % placed.length]));
}

function cuts(mark: FlowerOptions["mark"], line: number, width: number): Region[] {
  if (mark === false) return [];
  if (mark === "veins") {
    return tips.flatMap(([x, y]) => {
      const end: V = [x * width * .58, y * .58];
      return [thickSeg([0, 0], end, line), disc(end, line / 2)];
    });
  }
  const reach = Math.asin(.59 * width / bend.r);
  const curve = thickArc(bend.c, bend.r, line, -Math.PI / 2 - reach, -Math.PI / 2 + reach);
  const middle = { ...bend, a0: -Math.PI / 2 - reach, a1: -Math.PI / 2 + reach, t: "A" as const };

  return [curve, disc(pieceStart(middle), line / 2), disc(pieceEnd(middle), line / 2)];
}

/** Size is the distance from the heart to the upright tip. */
export const gentianFlower = definePart<FlowerOptions>({
  id: "gentian-flower",
  name: { en: "Gentian flower", ja: "竜胆の花" },
  description: {
    en: "Five pointed petals with ruled sides, the side petals reaching furthest. A curved white line under the heart or five white veins mark the face.",
    ja: "先のとがった花びら五枚を定規で引き、左右の花びらをいちばん長くします。花の中ほどに白い弧を一本、または白い筋を五本入れます。",
  },
  families: ["rindo"],
  sources: [
    { frame: 13, page: "R", row: 2, col: 2, label: "三ッりんだう" },
    { frame: 13, page: "R", row: 2, col: 3, label: "三ッさゝりんだう" },
    { frame: 13, page: "R", row: 2, col: 1, label: "利休りんだう" },
  ],
  sampleSize: 62,
  sampleOptions: { motif: "gentian" },
  build(c, centre, turn, size, { motif, keyline, mark = "curve", width = 1, paper = PAPER }) {
    if (!Number.isFinite(width) || width <= 0 || width > 1) throw new Error("gentian-flower: width must be above zero and at most one");
    const ink = carve([star(width)], cuts(mark, paper / size, width));

    fillPart(c, motif, ink, { k: size, at: centre, turn }, keyline);
  },
});

export default gentianFlower;
