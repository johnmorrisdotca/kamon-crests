import { aoiGurumaBuild, mitsuWariAoiBuild, mitsuTsuruAoiMaruBuild } from "./drawn/aoi-wheels.ts";
import { mitsuWariTachiAoiBuild } from "./drawn/mitsu-wari-tachi-aoi.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const aoiGuruma = defineCrest({
  id: "aoi-guruma",
  name: { en: "Hollyhock wheel", ja: "葵車" },
  reading: "あおいぐるま",
  romaji: "aoi guruma",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["葵くるま"],
  construction: {
    en: "Six hollyhock leaves point at a round centre, a sixth of a turn apart. Six stems leave the centre, each passing between two leaves, rounding the outside of its own leaf and joining it between its lobes. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "葵の葉を六枚、葉先を丸い中心に向けて、6分の1回転ずつ向きを変えて置きます。中心から茎を六本伸ばし、それぞれをとなり合う二枚の葉の間に通して、つなぐ葉の外側を回り込ませ、二つの裂片の間でその葉につなぎます。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 葵くるま in frame 36 of the 1892 crest book (right page, second row, fourth column from the right), at the frame's full size. The unit is 1.57 pixels of the frame; the farthest ink, the outside of a stem where it rounds its leaf, stands 107.5 from the middle. Six leaves point inward at even sixths of a turn, the first upright, about a round middle of radius 13, an open ring in the book and drawn here as a black disc, as in the earlier design and in 六つ葵車. The leaf is read from the top and bottom leaves. The tips stand 34 to 41 from the middle on the six leaves: drawn 38. The point between a leaf's curls stands 85 out, so the tip is 47 from it. Each lobe is a circle of radius 16 about a point 15 to the side and 1 toward the tip; the side ruled from the tip to touch it leaves the middle line at 37 degrees, where the cell's leaves at 39 to 40. The curl is a circle of radius 4 about a point 7.5 to the side. The cell's bud is white and runs from about 9 to 44 from the point between the curls, 9 wide; here it is drawn from 9 to 40, so that the white line round it stays inside the tip. Five blades a side point from the curl 20, 45, 70, 95 and 125 degrees from the middle line. Each stem is a band 7 wide, drawn in the book as two lines with white between and here as one black band. Its middle line is read through points 13 across and 22 up, 16.5 and 32, 24 and 43, 34 and 53, 43 and 62, then round the leaf's lobe about a point 22 across and 79 up: it is drawn as three arcs that meet without a corner, of radius 74, 60 and 22, the last about that point, ending between the lobes half a unit inside their ink. The drawn line passes within 2 of the first four points read and 4 inside the fifth. Where the stem comes up to its lobe the white between them narrows to nothing, and from there to its end the stem shows as a thin edge along the lobe, as the cell's stem runs into the leaf. The cell is drawn freehand and its six leaves and stems differ; they are drawn alike. The book draws each vein as a small pointed blade, about a fifth to a quarter as wide as it is long. Here a blade is the lens between two equal arcs on its line from the curl, 0.22 as wide as it is long, starting 6 beyond the curl's circle, with a white line round it that ends a white line short of the leaf's edge: the same blade as 三つ蔓葵's, whose 0.22 and 6 were read from that crest's own cell in this frame. The book's blades are of several lengths and fill the leaf more closely. The book draws each curl as an open scroll; here the curl is a struck arc with a hook, every white line the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, second row, fourth column from the right: 葵くるま", ja: "右頁、二段目、右から四列目「葵くるま」" }, read: "2026-12-06", measured: true },
  build(c) {
    aoiGurumaBuild(c);
  },
});

export const mitsuWariAoi = defineCrest({
  id: "mitsu-wari-aoi",
  name: { en: "Three-part split hollyhock", ja: "三つ割り葵" },
  reading: "みつわりあおい",
  romaji: "mitsu wari aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリあふひ"],
  construction: { en: "Three long halves of hollyhock leaves turn inside a circular edge. Each half has one eye at the broad end and a fan of veins toward its tapering tip.", ja: "葵の片葉を三枚、丸い輪郭の中で回して置きます。それぞれの広い根元に巻き目を一つ置き、細い葉先へ葉脈を広げます。" },
  measured: "Three elongated half-leaves follow the outer circle at their points, with the curled eyes set about a third of a turn apart. The curved open channels between them form one three-armed opening.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, first row, third column from the right: 三ッワリあふひ", ja: "左頁、一段目、右から三列目「三ッワリあふひ」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuWariAoiBuild(c);
  },
});

export const mitsuWariTachiAoi = defineCrest({
  id: "mitsu-wari-tachi-aoi",
  name: { en: "Three-part split standing hollyhock", ja: "三つ割り立ち葵" },
  reading: "みつわりたちあおい",
  romaji: "mitsu wari tachi aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリ立葵"],
  construction: {
    en: "Three hollyhock leaves stand inside a thin ring with their tips together at the centre, a third of a turn apart. A leaf is two round lobes with a side ruled from the tip to touch each, a bud on its middle line, a curl each side of the notch and six pointed blades fanned from each curl toward the edge, a white line round each. From the notch a stalk runs out between the lobes and sweeps round to the left as a horn that ends in a point. A branch runs the other way along the ring to a half leaf clipped by the ring, its lobe hanging inward. The part at the upper right is built first, then the other two clockwise, each turned a third of a turn from it.",
    ja: "細い輪の中に、葵の葉を三枚、葉先を中心に集めて、120度ずつ離して置きます。葉は丸い二つの裂片からなり、葉先からそれぞれの裂片に接する直線を引きます。中央の線の上につぼみ形を置き、切れ込みの両わきに渦を一つずつ描き、それぞれの渦から縁へ向けて、先のとがった葉脈を六本ずつ扇のように並べ、それぞれを細い白線で囲みます。切れ込みから二つの裂片のあいだを通って茎が外へ出て、左へ回り込み、先のとがった角の形で終わります。反対の向きには枝が輪に沿って伸び、輪で切られた片葉につながります。片葉の裂片は内側に垂れます。右上の組を先に作図し、ほかの二組はそれを120度ずつ回して、時計回りの順に置きます。",
  },
  measured: "Measured from the book's cell at the frame's full size, in grid units of 1.5 pixels, the outer edge of the ring 98 units from the centre. The cell is drawn freehand and printed turned about 8 degrees anticlockwise, and its three parts differ; the drawing takes the part whose leaf has its notch toward the bottom of the cell, the one the cell prints most clearly, stood upright, and repeats it by exact thirds of a turn, without averaging in the other two. The print's three leaf tips meet at the centre, and so do the drawing's: a leaf has its tip at the centre and the point between its curls 43 from it. Each half is a round lobe of 21.5 about a point 16 to the side and 36 out, with a side ruled from the tip to touch it. The bud on the middle line runs from 5 to 40 out and is 5 wide either side. A curl of 6 stands 12 to the side and 43 out. The book draws the veins as pointed blades that fan from the curl; here there are six a side, 17, 43, 69, 95, 121 and 147 degrees round from the line to the tip, each drawn as the hollyhock family's blade, the lens between two equal arcs on its line, 0.22 as wide as it is long, starting 4 beyond the curl's circle, with a white line round it that ends a white line short of the edge: the same blade as 立ち葵's and 三つ蔓葵's, whose 0.22 was read from 三つ蔓葵's own cell in this frame. The book's blades are of several lengths and fill the leaf more closely. The stalk leaves the notch as a neck from 3.5 to 10.5 right of the middle line and sweeps left as a horn between a circle of 43 about the point 16.5 left and 52 down and a circle of 33.5 about the point 21.5 left and 55 down, to a point on the outer one 146 degrees round from the level line on the right. The neck rises between the lobes to 1 past the notch, and a white line parts it from each lobe, as the book's lines of the lobes run down beside it. The halves of a leaf lap 0.3 over the middle line and the stalk's foot laps 1.5 into the branch, so that no hairline shows there; these laps are part of the drawing, not readings. A branch 6 wide runs along the ring from straight below the centre to 33 degrees further round, with a thinner 4 wide tail 12 degrees back the other way under the stalk's foot, to the clipped half leaf, whose tip and notch stand 30 and 57 degrees below the level line on the right, on a struck circle of 93.5 about the centre, a round number that leaves the half's farthest point about 1.7 on the page inside the ring, a little more than a white line. The half is the same leaf, 0.87 of the size, the size its tip and notch on that circle give, without the bud. The ring is 2.5 wide in the cell and is drawn solid with the branches, which run into it, so it is not the package's separate ring and the crest's frame stays none. Every white line is 1.6, the package's hair weight, because the book prints the crest in outline and shows no width for them. Laid over the cell turned back 8 degrees, the drawn part matches the part it is read from; the print's other two parts differ from it, so there the horns' sweep, the lobes and the clipped leaves stand up to about 6 units from the print's. No Wikimedia Commons picture or present-day drawing is used.",
  note: {
    en: "Measured from its own cell in the 1892 crest book (frame 36). The print is drawn freehand, turned about 8 degrees, and its three parts differ: the clearest part is drawn and repeated exactly by thirds of a turn, so the other two stand up to about 6 units from the print's. The leaf tips meet at the centre, as in the print. The clipped half leaf is the same leaf at 0.87 of the size, set a little more than a white line inside the ring. The blades' width, 0.22 of their length, is read from 三つ蔓葵's cell in the same frame. The small laps that hide hairlines are chosen, not read.",
    ja: "1892年の紋帳にあるこの紋の図（36コマ）から測りました。図は手描きで、約8度かたむいて刷られ、三つの組の形も少しずつちがいます。いちばんはっきりした組を描き、それを120度ずつ回して三つにしているので、ほかの二つの組とは、最大で約6目盛りずれます。三枚の葉先は、図と同じく中心で合わさります。輪で切られた片葉は、同じ葉を0.87倍にしたもので、輪から細い白線より少し広く（約1.7）内側に置いています。葉脈の幅（長さの0.22）は、同じコマの「三つ蔓葵」の図から測りました。細いすき間が見えないように少し重ねている部分は、測った値ではなく、描くために決めた値です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, second row, fourth column from the right: 三ッワリ立葵 (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から四列目「三ッワリ立葵」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-08", measured: true },
  build(c) {
    mitsuWariTachiAoiBuild(c);
  },
});

export const mitsuTsuruAoiMaru = defineCrest({
  id: "mitsu-tsuru-aoi-maru",
  name: { en: "Round of three vining hollyhocks", ja: "三つ蔓葵丸" },
  reading: "みつつるあおいまる",
  romaji: "mitsu tsuru aoi maru",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッつるあふひ丸"],
  construction: {
    en: "Three hollyhock leaves lie sideways around an open centre inside a thin ring, a third of a turn apart, each turned the same way so that they chase one another round. Each leaf's stem sweeps out between two circles and runs into the ring; beneath it a tendril leaves the ring and curls down into a hook, a white line between the two, and its outer lobe runs under the ring, ending a white line short of it. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "細い輪の内側に、葵の葉を三枚、開いた中心のまわりに3分の1回転ずつ向きを変えて横向きに置きます。三枚とも同じ向きに倒れ、輪に沿って互いを追いかけるように回ります。葉から長い茎を二つの円にはさまれた形で伸ばし、輪につなげます。その下に、輪から出て下へ巻き込み、かぎの形になる蔓を添え、茎との間に細い白線を残します。葉の外側の裂片は輪の下にもぐり、輪から細い白線ひとすじ分手前で終わります。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 三ッつるあふひ丸 in frame 36 of the 1892 crest book (left page, fourth row, fourth column from the right), at the frame's full size. The unit is a hundredth of the ring's outer radius, 1.57 pixels of the frame. Three leaves lie sideways inside a thin ring, chasing one another round it; the printed centre is open. The ring's two printed circles stand 95.7 and 88.8 from their centre, read at about twenty angles to within 1.2, so the ring here is 96 to 89.1, 6.9 wide: 0.5 wider than the package's thin ring (6.4), kept at the book's width; the book draws it about a point 2 to 3 off the leaves' middle, and here it is about the middle. The stem and the tendril are read from the top leaf's, on the page's scale. The stem's upper line is a circle of radius 70 about (35, 0) and its lower line one of 68 about (41, -6), each read along ten points to within 0.6; the stem between them is 10.6 wide at the leaf and 6.1 by the ring, and its upper line runs into the ring's inner line. Under the stem the tendril leaves the ring: its top is the stem's lower line and its foot runs about 6 below it, read as 6.3 to 6.5, so it is a band 6 wide on a circle of radius 65 about the same point. It turns down into the hook, whose outer line is read as a circle of radius 9 about (48.2, 46.5) to within 0.22: here a circle of radius 10 touches the band inside, 55 from its centre and 52.75 across, so that the band's middle line stands at 42.75 across on the hook's left, midway between the cell's outer line there (39.5) and its inner line (46), and one of 6 touches that at its left, its outer edge 9 about (48.75, 47.7), and the band runs round to 30 degrees above its level line. The book's line between the stem and the tendril runs from 46.6 to 58.1 across and stops short of the ring, where the two join; here it is a white line just inside the stem's lower circle, between the same two places. The stem starts on the upright line through the middle, deep inside its leaf, and is cut half a unit inside the leaf's lobes. The cell is drawn freehand and its three leaves differ, so each number of a leaf's place and size is the mean of the three. The point between a leaf's curls stands 52.8, 48 and 61.3 from the middle: drawn 54, their mean. The three stand 13, 1.5 and 7 degrees short of even thirds of a turn from upright: drawn 7 short, a third of a turn apart. The tips are 60.2, 63.9 and 68.2 from that point: drawn 64, their mean. The leaves lie 92, 100.5 and 121 degrees round from the line out to them: drawn 104.5. Each lobe is drawn as a circle of radius 27.5 about a point 21.5 to the side and 2 up, read across the three leaves. The curl, the veins and the bud's width are not read from this cell but taken from 三ッつるあふひ, second column of the same row of the same page, whose leaf this cell's agree with: the curl 6 in radius, read there about a point 7 to the side and struck here 8.2 to the side so that its white line stays clear of the bud's, five pointed blades a side 16, 48, 70, 92 and 114 degrees from the middle line, each 0.22 as wide as it is long with a white line round it, and a bud 12 wide. The bud is drawn from 8 to 57 above the point between the curls, so that the white line round it stays inside the tip and clear of the curls. In the book the leaves' outer lobes run under the thin ring. Here they do the same: the leaves stand in the cell's places, and a leaf is cut away from a white line inside the ring outward, the ring lying over it; in the book the leaf's outline runs up to the ring, and here a white line stands between. A blade on that lobe ends a white line short of the cut. A leaf is drawn 0.98 of the mean size, so that a white line stands between it and the next leaf. The book draws each curl as an open scroll; here it is a struck arc with a hook. Every white line is the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, fourth row, fourth column from the right: 三ッつるあふひ丸", ja: "左頁、四段目、右から四列目「三ッつるあふひ丸」" }, read: "2026-12-06", measured: true },
  build(c) {
    mitsuTsuruAoiMaruBuild(c);
  },
});
