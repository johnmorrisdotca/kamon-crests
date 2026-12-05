// More knotted wild geese of the 1892 crest book, each struck from its own cell.
import { SHINSEN_MONCHO } from "./books.ts";
import { kokumochiMusubiKariganeBuild } from "./drawn/kokumochi-musubi-karigane.ts";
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

export const kokumochiMusubiKarigane = defineCrest({
  id: "kokumochi-musubi-karigane",
  name: { en: "Knotted wild goose on a black disc", ja: "石持ち結び雁金" },
  reading: "こくもちむすびかりがね",
  romaji: "kokumochi musubi karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持結び雁金", "石持むすび雁金"],
  source: cell(18, "right page, row 2, third column from the right: 石持むすび雁金", "右頁、二段目、右から三列目「石持むすび雁金」"),
  measured:
    "The 1892 crest book's 石持むすび雁金 (frame 18, right page, row 2, third column from the right), printed in outline. Its disc is about 307 pixels across between the middles of its printed line, which is set on the layout circle, 0.63 of a unit to the pixel. 石持ち is a black disc with the crest left white on it, so the disc is ink here and the goose is paper, and each printed line inside the goose is a black line 2 wide. The goose is measured from this cell alone: its head is large and it is in three pieces. Circles were fitted to the middle of the printed lines and rounded to whole numbers on the page's grid: the band's upper edge a circle of radius 82 about (31, -47), the right wing's lower edge 49 about (63, -33), the loop 52 with its centre 34 below the disc's and placed so that it touches the band's circle from inside (about 4 to the right of the axis), the eye of the knot 9 about (2, -29), the left wing's upper edge 77 about (-29, -47), the head 43 about (-1, 38) and the hollow under it 54 about (26, -13). The left wing's two lower edges and the line under the throat are straight in the print and are ruled through (-92, -5) and (-46, 5), (-42, 5) and (-17, 27), and (-31, 36) and (-9, 31). The print draws the seam from the wing's lower edge to the eye of the knot as two lines side by side, and the eye of the knot as a drop; here the seam is one ruled black line and the eye a round dot of the drop's width. The black ground between the three pieces is as wide as the print leaves it between their outlines, 4 to 6 units; it comes from the pieces' own measured edges. The eye is a black ring of radius 7 and 2 wide about a dot of radius 3 at (-11, 62), as printed. The beak is ruled from its point at (-62, 40) to the head's circle and to (-34, 37) under the throat. The print hatches it; here it is left white, with black lines from the corner of the mouth at (-26, 46) to where the beak's edges leave the head, and a black line for the mouth that ends at (-52, 42). No other drawing was looked at for this crest.",
  construction: {
    en: "A black disc, with a wild goose left white on it whose body is tied in one turn of a knot. The goose is in three pieces with black ground between them. One circle gives the upper edge of the right wing; it runs on over the left side, where the circle of the loop touches it from inside and takes over. A second circle gives the right wing's lower edge. From the point where that edge enters the loop, a black seam is ruled to touch the small round eye of the knot, so that the eye hangs from the seam's end. The left wing lies under a circle and above two ruled lines that meet in a corner. The head is a large circle, hollowed underneath by another circle and cut by a line ruled under the throat. Its eye is a black ring about a dot. The beak is ruled, with a black line at its root and one for the mouth.",
    ja: "黒い円の中に、体を一回結んだ形の雁を白く抜きます。雁は三つに分かれ、間に黒地が残ります。一つの円が右の翼の上の縁になり、そのまま左側へ回ります。そこへ結び目の輪の円が内側から接し、縁はそこから輪の円の弧に切り替わります。もう一つの円が右の翼の下の縁です。その縁が輪に入る点から、結び目の小さな丸い穴に触れるまで、黒い線を定規で引きます。穴は、この線の先に下がる形になります。左の翼は一つの円の下にあり、下側は角で交わる二本の直線です。頭は大きな円で、下を別の円でくぼませ、のどの下を直線で切ります。目は黒い輪と点です。くちばしは直線で引き、付け根と口に黒い線を入れます。",
  },
  build: kokumochiMusubiKariganeBuild,
});
