// More knotted wild geese of the 1892 crest book, each struck from its own cell.
import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiMusubiKariganeBuild } from "./drawn/maru-ni-musubi-karigane.ts";
import type { CrestDef } from "./types.ts";
import { defineCrest } from "./util.ts";

const READ_AT = "2026-12-05";
const cell = (frame: number, en: string, ja: string): NonNullable<CrestDef["source"]> => ({
  ...SHINSEN_MONCHO,
  frame,
  place: { en: `${en} (measured, and drawn with compass and ruler)`, ja: `${ja}（寸法を測り、コンパスと定規で描いたもの）` },
  read: READ_AT,
  measured: true,
});

export const maruNiMusubiKarigane = defineCrest({
  id: "maru-ni-musubi-karigane",
  name: { en: "Knotted wild goose in a circle", ja: "丸に結び雁金" },
  reading: "まるにむすびかりがね",
  romaji: "maru ni musubi karigane",
  frame: "ring-medium",
  motifs: [{ motif: "goose", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に結雁金", "丸にむすびかりがね"],
  source: cell(17, "left page, row 3, fourth column from the right: 丸にむすびかりがね", "左頁、三段目、右から四列目「丸にむすびかりがね」"),
  measured:
    "The 1892 crest book's 丸にむすびかりがね (frame 17, left page, row 3, the leftmost cell), printed in outline. Its ring is about 303 pixels across between the middles of its outer printed line, which is set on the layout circle, 0.63 of a unit to the pixel; the ring is 14 wide between the middles of its two printed lines and is drawn at that width. The goose is measured from this cell alone: its wings lie almost level and its head is small. The ring is narrower than the package's usual 丸に ring of 16.8, and the wing tips reach it with no white gap, both as the cell has them. Circles were fitted to the middle of the printed lines and rounded to whole numbers on the page's grid: the right wing's upper edge a circle of radius 70 about (25, -39), the left wing's 79 about (-24, -48), the head 28 about (4, 31) and the eye of the knot 8 about (2, -14). The wings' lower edges are all but straight in the print; each is a circle of radius 112, about (40, -100) and (-40, -100). In the print the wing tips run into the ring's inner line; here the two edges of each wing are carried on until they meet, 2 or 3 units inside the ring's ink, which moves the lower edges down by up to 2 units at the tips. The loop is drawn by hand as an upright oval with a flat foot; here it is three circles that touch: a left side of radius 48 that touches the band's circle from inside, its centre 20 below the ring's (about 14 to the right of the axis), a right side of 44 about (-5, -18), and a foot of 36 that touches both. The foot is rounder than the print's, which stands up to 3 units outside it at the lower left. The seam from the wing's lower edge to the eye of the knot is ruled. Each printed line that parts two pieces of the goose is a white line 2 wide. The print's eye is an almond about a small circle and is drawn as a round white ring about its dot, 5 and 2 wide about (-3, 48), as the package's other geese from this book have it, so its white ring is 3 wide; the cheek is an arc of radius 9 about (7, 48). The knot's eye, a drop in the print, is a round hole of the print's width. The beak is ruled from its point at (-39, 38) to the head's circle, with white lines from the corner of the mouth at (-15, 40) to where the beak's edges leave the head, and a white line for the mouth that ends at (-31, 39) as the print's does; the small triangle inside the beak is left out. A Wikimedia Commons picture of the crest was looked at only to check that the result reads the same; no number was taken from it.",
  construction: {
    en: "A ring at the width its book cell shows, and inside it a wild goose in flight whose body is tied in one turn of a knot. The wings lie almost level and their tips run on into the ring. One circle gives the upper edge of the right wing; it runs on over the neck, where the left side of the loop touches it from inside and takes over. The loop is an oval of three circles: its two sides, and a foot that touches both. From the point where the right wing's lower edge enters the loop, a white seam is ruled to touch the small round eye of the knot, so that the eye hangs from the seam's end. The left wing lies between two more circles and stops a white line short of the band. The head is a circle behind both wings, with a white ring for the eye and an arc for the cheek. The beak is ruled, with a white line at its root and one for the mouth.",
    ja: "本の図と同じ太さの輪の中に、体を一回結んだ形の飛ぶ雁を入れます。翼はほぼ水平で、先は輪につながります。一つの円が右の翼の上の縁になり、そのまま首の上を通ります。そこへ結び目の輪の左側の円が内側から接し、縁はそこからその円の弧に切り替わります。結び目の輪は三つの円でできた卵形で、左右の円と、その両方に内側から接する下の円です。右の翼の下の縁が結び目の輪に入る点から、結び目の小さな丸い穴に触れるまで、白い線を定規で引きます。穴は、この線の先に下がる形になります。左の翼は別の二つの円の間にあり、帯の手前で白い線を残して止まります。頭は両方の翼の後ろにある円で、目は白い輪、頬は弧です。くちばしは直線で引き、付け根と口に白い線を入れます。",
  },
  build: maruNiMusubiKariganeBuild,
});
