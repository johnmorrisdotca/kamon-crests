import { carve, disc, pieceEnd, pieceStart, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface FlowerOptions extends PartOptions {
  /** A curved line under the heart, five veins from the heart, or false for a plain flower. Defaults to the curved line. */
  mark?: "curve" | "veins" | false;
}

const tips: V[] = [[0, 1], [1.47, .22], [.97, -.853], [-.97, -.853], [-1.47, .22]];
const right: V[] = [tips[0], [.62, .5], tips[1], [.85, -.265], tips[2], [0, -.53]];
const corners = [...right, ...right.slice(1, -1).reverse().map(([x, y]): V => [-x, y])];
const star: Region = corners.map((corner, index) => seg(corner, corners[(index + 1) % corners.length]));
const bend = { c: [0, .68] as V, r: .9 };
const reach = Math.asin(.59 / bend.r);

function cuts(mark: FlowerOptions["mark"], line: number): Region[] {
  if (mark === false) return [];
  if (mark === "veins") {
    return tips.flatMap(([x, y]) => {
      const end: V = [x * .58, y * .58];
      return [thickSeg([0, 0], end, line), disc(end, line / 2)];
    });
  }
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
  build(c, centre, turn, size, { motif, keyline, mark = "curve", paper = PAPER }) {
    const ink = carve([star], cuts(mark, paper / size));

    fillPart(c, motif, ink, { k: size, at: centre, turn }, keyline);
  },
});

export default gentianFlower;
