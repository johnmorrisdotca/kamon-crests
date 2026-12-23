import { carve, disc, pieceEnd, pieceStart, seg, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { fillPart } from "./layers.ts";
import { PAPER, definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

interface FlowerOptions extends PartOptions {
  /** A curved line under the heart, five veins from the heart, or false for a plain flower. Defaults to the curved line. */
  mark?: "curve" | "veins" | false;
  /** The wide flower of 三ッりんだう, the tall large flower or the small flower of 三ッさゝりんだう, or the even small flower of 利休りんだう. Defaults to the wide flower. */
  form?: keyof typeof FORMS;
}

// Each form's right half, read from its cell: the upright tip, a corner, the side tip, a corner, the lower tip and the notch
// on the axis; and how far along a lower petal its vein runs.
const FORMS = {
  wide: { right: [[0, 1], [.62, .5], [1.47, .22], [.85, -.265], [.97, -.853], [0, -.53]] as V[], lower: .58 },
  tall: { right: [[0, 1], [.43, .41], [1.24, .355], [.83, -.03], [.88, -.51], [0, -.29]] as V[], lower: .58 },
  even: { right: [[0, 1], [.36, .42], [1.03, .3], [.6, -.2], [.66, -.82], [0, -.48]] as V[], lower: .5 },
  small: { right: [[0, 1], [.42, .37], [.977, .142], [.45, -.2], [.56, -.42], [0, -.2]] as V[], lower: .45 },
};
const bend = { c: [0, .68] as V, r: .9 };
const reach = Math.asin(.59 / bend.r);
const flip = ([x, y]: V): V => [-x, y];

function star(right: V[]): Region {
  const corners = [...right, ...right.slice(1, -1).reverse().map(flip)];

  return corners.map((corner, index) => seg(corner, corners[(index + 1) % corners.length]));
}

function cuts(mark: FlowerOptions["mark"], line: number, { right, lower }: (typeof FORMS)[keyof typeof FORMS]): Region[] {
  if (mark === false) return [];
  if (mark === "veins") {
    const ends = [[right[0], .58], [right[2], .58], [right[4], lower], [flip(right[4]), lower], [flip(right[2]), .58]] as [V, number][];

    return ends.flatMap(([[x, y], share]) => {
      const end: V = [x * share, y * share];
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
    en: "Five pointed petals with ruled sides, the side petals reaching furthest. A curved white line under the heart or five white veins mark the face. The tall and small forms have a longer upright petal and shorter lower petals.",
    ja: "先のとがった花びら五枚を定規で引き、左右の花びらをいちばん長くします。花の中ほどに白い弧を一本、または白い筋を五本入れます。背の高い形と小さい形は、上の花びらが長く、下の花びらが短い形です。",
  },
  families: ["rindo"],
  sources: [
    { frame: 13, page: "R", row: 2, col: 2, label: "三ッりんだう" },
    { frame: 13, page: "R", row: 2, col: 3, label: "三ッさゝりんだう" },
    { frame: 13, page: "R", row: 2, col: 1, label: "利休りんだう" },
  ],
  sampleSize: 62,
  sampleOptions: { motif: "gentian" },
  build(c, centre, turn, size, { motif, keyline, mark = "curve", form = "wide", paper = PAPER }) {
    const ink = carve([star(FORMS[form].right)], cuts(mark, paper / size, FORMS[form]));

    fillPart(c, motif, ink, { k: size, at: centre, turn }, keyline);
  },
});

export default gentianFlower;
