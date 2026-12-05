import { aoiGurumaBuild, mitsuWariAoiBuild, mitsuWariTachiAoiBuild, mitsuTsuruAoiMaruBuild } from "./drawn/aoi-wheels.ts";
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
    en: "Six hollyhock leaves point at a round centre, a sixth of a turn apart. Six stems leave the centre, each passing between two leaves, rounding the outside of its own leaf and joining it between its lobes. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, white veins are ruled from the curl to the edge, and a bud lies on the middle line.",
    ja: "葵の葉を六枚、葉先を丸い中心に向けて、6分の1回転ずつ向きを変えて置きます。中心から茎を六本伸ばし、それぞれをとなり合う二枚の葉の間に通して、つなぐ葉の外側を回り込ませ、二つの裂片の間でその葉につなぎます。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ白い葉脈を引き、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 葵くるま in frame 36 of the 1892 crest book (right page, second row, fourth column from the right), at the frame's full size. The unit is 1.57 pixels of the frame; the farthest ink, the outside of a stem where it rounds its leaf, stands 107.5 from the middle. Six leaves point inward at even sixths of a turn, the first upright, about a round middle of radius 13, an open ring in the book and drawn here as a black disc, as in the earlier design and in 六つ葵車. The leaf is read from the top and bottom leaves. The tips stand 34 to 41 from the middle on the six leaves: drawn 38. The point between a leaf's curls stands 85 out, so the tip is 47 from it. Each lobe is a circle of radius 16 about a point 15 to the side and 1 toward the tip; the side ruled from the tip to touch it leaves the middle line at 37 degrees, where the cell's leaves at 39 to 40. The curl is a circle of radius 4 about a point 7.5 to the side. The cell's bud is white and runs from about 9 to 44 from the point between the curls, 9 wide; here it is drawn from 9 to 40, so that the white line round it stays inside the tip. Five veins a side leave the curl 20, 45, 70, 95 and 125 degrees from the middle line. Each stem is a band 7 wide, drawn in the book as two lines with white between and here as one black band. Its middle line is read through points 13 across and 22 up, 16.5 and 32, 24 and 43, 34 and 53, 43 and 62, then round the leaf's lobe about a point 22 across and 79 up: it is drawn as three arcs that meet without a corner, of radius 74, 60 and 22, the last about that point, ending between the lobes half a unit inside their ink. The drawn line passes within 2 of the first four points read and 4 inside the fifth. Where the stem comes up to its lobe the white between them narrows to nothing, and from there to its end the stem shows as a thin edge along the lobe, as the cell's stem runs into the leaf. The cell is drawn freehand and its six leaves and stems differ; they are drawn alike. The book draws each vein as a small pointed blade and each curl as an open scroll; here a vein is one white line ruled from the curl to the edge, the veins spread through the leaf, and the curl is a struck arc with a hook, every white line the package's hair weight, 1.6 on the page.",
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
  construction: { en: "Three hollyhock leaves meet at their points in the middle. The outer portions alternate clipped leaves with curved stalks inside the round edge.", ja: "葵の葉を三枚置き、葉先を中央で合わせます。丸い外縁の内側には切り分けた片葉と曲がった茎を交互に置きます。" },
  measured: "Three heart leaves occupy the centre of the print, with three small veined leaf portions tucked along the edge. Curved stems separate the broad outer openings.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, second row, fourth column from the right: 三ッワリ立葵", ja: "左頁、二段目、右から四列目「三ッワリ立葵」" }, read: "2026-11-26", measured: true },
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
    en: "Three hollyhock leaves lie sideways around an open centre inside a thin ring, a third of a turn apart, each turned the same way so that they chase one another round. Each leaf has a sweeping stem and a short curling tendril by the ring. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, white veins are ruled from the curl to the edge, and a bud lies on the middle line.",
    ja: "細い輪の内側に、葵の葉を三枚、開いた中心のまわりに3分の1回転ずつ向きを変えて横向きに置きます。三枚とも同じ向きに倒れ、輪に沿って互いを追いかけるように回ります。葉から長い茎を伸ばし、輪のそばには先を巻いた短い蔓を添えます。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ白い葉脈を引き、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 三ッつるあふひ丸 in frame 36 of the 1892 crest book (left page, fourth row, fourth column from the right), at the frame's full size. The unit is a hundredth of the ring's outer radius, 1.57 pixels of the frame. Three leaves lie sideways inside a thin ring, chasing one another round it, each with a sweeping stem and a short curling tendril by the ring; the printed centre is open. The ring, the stems and the tendrils are as they were, except that a stem now ends half a unit inside its leaf's lobes. The cell is drawn freehand and its three leaves differ, so each number of a leaf's place and size is the mean of the three. The point between a leaf's curls stands 52.8, 48 and 61.3 from the middle: drawn 54, their mean. The three stand 13, 1.5 and 7 degrees short of even thirds of a turn from upright: drawn 7 short, a third of a turn apart. The tips are 60.2, 63.9 and 68.2 from that point: drawn 64, their mean. The leaves lie 92, 100.5 and 121 degrees round from the line out to them: drawn 104.5. Each lobe is drawn as a circle of radius 27.5 about a point 21.5 to the side and 2 up, read across the three leaves. The curl, the veins and the bud's width are not read from this cell but taken from 三ッつるあふひ, second column of the same row of the same page, whose leaf this cell's agree with: the curl 6 in radius, read there about a point 7 to the side and struck here 8.2 to the side so that its white line stays clear of the bud's, six veins a side 15, 35, 55, 75, 95 and 118 degrees from the middle line, and a bud 12 wide. The bud is drawn from 8 to 57 above the point between the curls, so that the white line round it stays inside the tip and clear of the curls. In the book the leaves' lobes run under the thin ring. Here the leaves and their places are drawn nine tenths of that size, so that a white line stands between the leaves and the ring. The book draws each vein as a small pointed blade and each curl as an open scroll; here a vein is one white line ruled from the curl to the edge, the veins read as evenly spread, and the curl is a struck arc with a hook, every white line the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, fourth row, fourth column from the right: 三ッつるあふひ丸", ja: "左頁、四段目、右から四列目「三ッつるあふひ丸」" }, read: "2026-12-06", measured: true },
  build(c) {
    mitsuTsuruAoiMaruBuild(c);
  },
});
