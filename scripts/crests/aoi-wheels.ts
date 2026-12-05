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
  construction: { en: "Six veined hollyhock leaves point toward the hub. Every stem bends through the channel between two leaves and turns back into a leaf at the outer edge.", ja: "葵の葉を六枚、葉先を軸に向けて置きます。茎をとなり合う葉の間に通し、外側で巻き返して葉の根元へつなぎます。" },
  measured: "The leaves have pointed inner tips and curled bases by the rim. Their six stalks curve in the same direction, leaving six open channels around a round centre. The leaf construction is the same as the published hollyhock.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, second row, fourth column from the right: 葵くるま", ja: "右頁、二段目、右から四列目「葵くるま」" }, read: "2026-11-26", measured: true },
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
    en: "Three hollyhock leaves lie sideways around an open centre inside a thin ring, a third of a turn apart, each turned the same way so that they chase one another round. Each leaf has a sweeping stem and a short curling tendril by the ring, and its outer lobe runs under the ring, ending a white line short of it. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "細い輪の内側に、葵の葉を三枚、開いた中心のまわりに3分の1回転ずつ向きを変えて横向きに置きます。三枚とも同じ向きに倒れ、輪に沿って互いを追いかけるように回ります。葉から長い茎を伸ばし、輪のそばには先を巻いた短い蔓を添えます。葉の外側の裂片は輪の下にもぐり、輪から細い白線ひとすじ分手前で終わります。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 三ッつるあふひ丸 in frame 36 of the 1892 crest book (left page, fourth row, fourth column from the right), at the frame's full size. The unit is a hundredth of the ring's outer radius, 1.57 pixels of the frame. Three leaves lie sideways inside a thin ring, chasing one another round it, each with a sweeping stem and a short curling tendril by the ring; the printed centre is open. The ring is as it was. The book's stems are bold double-line bands, about 6 to 7 wide at the leaf and narrowing to a point by the ring; here a stem is one black band of one width, three arcs each touching the next. Its numbers are in the stem's own units, 0.93 of the cell's, as before: 5.5 wide (5.1 in the cell's units) on radii 89, 15 and 6.4, the hook beginning 36.8 degrees round the second arc, the angle that stands the hook nearest where it stood before. It ends half a unit inside its leaf's lobes. The cell is drawn freehand and its three leaves differ, so each number of a leaf's place and size is the mean of the three. The point between a leaf's curls stands 52.8, 48 and 61.3 from the middle: drawn 54, their mean. The three stand 13, 1.5 and 7 degrees short of even thirds of a turn from upright: drawn 7 short, a third of a turn apart. The tips are 60.2, 63.9 and 68.2 from that point: drawn 64, their mean. The leaves lie 92, 100.5 and 121 degrees round from the line out to them: drawn 104.5. Each lobe is drawn as a circle of radius 27.5 about a point 21.5 to the side and 2 up, read across the three leaves. The curl, the veins and the bud's width are not read from this cell but taken from 三ッつるあふひ, second column of the same row of the same page, whose leaf this cell's agree with: the curl 6 in radius, read there about a point 7 to the side and struck here 8.2 to the side so that its white line stays clear of the bud's, five pointed blades a side 16, 48, 70, 92 and 114 degrees from the middle line, each 0.22 as wide as it is long with a white line round it, and a bud 12 wide. The bud is drawn from 8 to 57 above the point between the curls, so that the white line round it stays inside the tip and clear of the curls. In the book the leaves' outer lobes run under the thin ring. Here they do the same: the leaves stand in the cell's places, and a leaf is cut away from a white line inside the ring outward, the ring lying over it; in the book the leaf's outline runs up to the ring, and here a white line stands between. A blade on that lobe ends a white line short of the cut. A leaf is drawn 0.98 of the mean size, so that a white line stands between it and the next leaf. The book draws each curl as an open scroll; here it is a struck arc with a hook. Every white line is the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, fourth row, fourth column from the right: 三ッつるあふひ丸", ja: "左頁、四段目、右から四列目「三ッつるあふひ丸」" }, read: "2026-12-06", measured: true },
  build(c) {
    mitsuTsuruAoiMaruBuild(c);
  },
});
