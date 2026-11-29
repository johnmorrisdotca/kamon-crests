import { DEG, arcA, onCircle, pieceEnd, pieceStart, seg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { bambooJoint } from "./bamboo-joint.ts";
import { fillPart } from "./layers.ts";
import { definePart } from "./part.ts";
import type { PartOptions } from "./part.ts";

const innerRadius = .67;
export const OPEN_CANE_MIDLINE = (1 + innerRadius) / 2;
const bank: V = [0, -OPEN_CANE_MIDLINE];
const leadingJoint = 30;
const halfSweep = leadingJoint * DEG;
const outlineWeight = 1.9;
const collarWidth = .34;
const collarHeight = .023;

function caneField(outer: number, inner: number, inset: number): Region {
  const outsideTrim = Math.asin(inset / outer);
  const insideTrim = Math.asin(inset / inner);
  const low = Math.PI / 2 - halfSweep;
  const high = Math.PI / 2 + halfSweep;
  const outside = arcA(bank, outer, low + outsideTrim, high - outsideTrim);
  const inside = arcA(bank, inner, high - insideTrim, low + insideTrim);
  return [outside, seg(pieceEnd(outside), pieceStart(inside)), inside, seg(pieceEnd(inside), pieceStart(outside))];
}

/**
 * Size is the outer radius of the circle the cane follows. Centre is halfway
 * across the cane's depth at the middle of its sweep, and turn faces outward.
 */
export const openBambooCane = definePart<PartOptions>({
  id: "open-bamboo-cane",
  name: { en: "Open bamboo cane section", ja: "中を抜いた竹の幹" },
  description: {
    en: "An outlined 60° cane section with one open interior. Size is the outer radius and must exceed about 11.5 units. The Yoshida cell's outer and inner edges are about 162 and 108 pixels from the centre. Its outline is about 3.2 pixels, or 1.9 units at outer radius 96. The stock collar's width and height are 0.34 and 0.023 of the outer radius. The crest supplies the inner streaks, tapered ends and flared nodes.",
    ja: "輪郭で囲んだ60度の竹の幹です。中を一つに白く抜きます。大きさは外側の半径で、約11.5単位を超える必要があります。吉田笹の外縁と内縁は中心から約162、108画素です。輪郭は約3.2画素で、外側の半径を96とすると1.9単位です。基本の節の幅と高さは外側の半径の0.34と0.023です。内側の筋、先細りの端、広がった節は紋ごとに加えます。",
  },
  families: ["take", "sasa"],
  sources: [{ frame: 38, page: "R", row: 2, col: 3, label: "吉田ささ" }],
  stock: true,
  sampleSize: 150,
  sampleOptions: { motif: "bamboo-grass" },
  build(c, centre, turn, size, { motif, paper, keyline }) {
    const inset = outlineWeight / size;
    if (2 * inset >= 1 - innerRadius) {
      throw new Error("open-bamboo-cane: the contour leaves no open interior at this size");
    }
    const outer = caneField(1, innerRadius, 0);
    const opening = caneField(1 - inset, innerRadius + inset, inset);
    fillPart(c, motif, [outer, opening], { k: size, at: centre, turn }, keyline);

    const middle = OPEN_CANE_MIDLINE * size;
    const origin = onCircle(centre, middle, (-90 - turn) * DEG);
    const at = onCircle(origin, middle, (90 - turn - leadingJoint) * DEG);
    bambooJoint.build(c, at, turn + leadingJoint + 90, collarWidth * size, {
      motif,
      paper,
      height: collarHeight * size,
    });
  },
});

export default openBambooCane;
