// The knotted wild goose, from frame 17 of the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { musubiKariganeBuild } from "./drawn/musubi-karigane.ts";
import type { CrestDef } from "./types.ts";
import { defineCrest, fam } from "./util.ts";

const READ_AT = "2026-12-05";
const cell = (en: string, ja: string): NonNullable<CrestDef["source"]> => ({
  ...SHINSEN_MONCHO,
  frame: 17,
  place: { en: `${en} (measured, and drawn with compass and ruler)`, ja: `${ja}（寸法を測り、コンパスと定規で描いたもの）` },
  read: READ_AT,
  measured: true,
});

export const musubiKarigane = defineCrest({
  id: "musubi-karigane",
  name: { en: "Knotted wild goose", ja: "結び雁金" },
  reading: "むすびかりがね",
  romaji: "musubi karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 1, arrangement: "single" }],
  families: [fam("Sanada", "真田", "さなだ")],
  aliases: ["knotted goose", "musubi kari", "結雁金", "むすびかりがね"],
  source: cell("left page, row 2, fourth column from the right: むすびかりがね", "左頁、二段目、右から四列目「むすびかりがね」"),
  measured:
    "The 1892 crest book's むすびかりがね (frame 17, left page, row 2, the leftmost cell), printed in outline and about 320 pixels from wing tip to wing tip in the full-size scan. Circles were fitted to the middle of its printed lines and rounded to whole numbers on the page's grid, 0.6 of a unit to the pixel, with the wing tips on the layout circle: the band's upper edge a circle of radius 72 about (32, -36), the right wing's lower edge 59 about (62, -48), the left wing's two edges 86 about (-24, -51) and 81 about (-54, -71), the head 32 about (10, 45) and the eye of the knot 9 about (8, -22). The book's loop is drawn by hand as an egg, flatter on its right side and fuller at the lower right, about 86 wide and reaching 76 below the wing tips; here it is one circle of radius 45, its centre 31 below the crest's and placed so that it touches the band's circle from inside (about 5.5 to the right of the axis), which stands up to 5 units outside the print at mid-height on the right, and up to 5 inside it at the lower right and where the wing's lower edge enters the loop. In the print the seam from that point to the eye of the knot is all but straight; here it is ruled. Each printed line that parts two pieces of the goose is a white line 2 wide here. The print's eye is an almond about a small circle; it is drawn here as a round white ring about its dot, 5 and 2 wide about the middle of the printed eye, as the package's other geese drawn from this book have it, and the knot's almond-shaped eye as a round hole of the print's width. The white line of the mouth ends where the print's does, 10 short of the beak's point. The small second triangle inside the beak and the short tick at the neck under the beak are left out. The loop's centre is found on the page by the compass set to 27, the difference of the band's and the loop's widths, stood on the band's centre and cut by the level 31 below the crest's. A Wikimedia Commons picture of the crest was looked at only to check that the result reads the same; no number was taken from it.",
  construction: {
    en: "A wild goose in flight whose body is tied in one turn of a knot. One circle gives the upper edge of the right wing; it runs on over the neck and down the left side, where the circle of the loop touches it from inside and takes over. A second circle gives the right wing's lower edge. From the point where that edge enters the loop, a white seam is ruled to touch the small round eye of the knot, so that the eye hangs from the seam's end: there the end of the band is tucked under the wing. The left wing lies between two more circles and stops a white line short of the band. The head is a circle behind both wings, with a white ring for the eye and an arc for the cheek. The beak is ruled, with a white line at its root and one for the mouth.",
    ja: "体を一回結んだ形の、飛ぶ雁です。一つの円が右の翼の上の縁になり、そのまま首の上を通って左側を下ります。そこへ輪の円が内側から接し、縁はそこから輪の円の弧に切り替わります。もう一つの円が右の翼の下の縁です。その縁が輪に入る点から、結び目の小さな丸い穴に触れるまで、白い線を定規で引きます。穴は、この線の先に下がる形になります。ここは、帯の端が翼の下にもぐり込むところです。左の翼は別の二つの円の間にあり、帯の手前で白い線を残して止まります。頭は両方の翼の後ろにある円で、目は白い輪、頬は弧です。くちばしは直線で引き、付け根と口に白い線を入れます。",
  },
  build(c) {
    musubiKariganeBuild(c);
  },
});
