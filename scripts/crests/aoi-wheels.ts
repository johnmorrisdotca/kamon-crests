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
  construction: {
    en: "Three hollyhock leaves stand inside a thread ring with their tips together at the centre, a third of a turn apart. Each leaf is two round lobes with a bud on its middle line, a curl beside the notch on each side, and six veins ruled from each curl to the edge. From beside each notch a stalk runs out and sweeps round to the left as a horn that ends in a point. A branch runs the other way along the ring to a half leaf clipped by the ring, its lobe hanging inward.",
    ja: "細い輪の中に、葵の葉を三枚、葉先を中心に集めて、三分の一回転ずつずらして置きます。葉は丸い二つの裂片からなり、中央の線の上につぼみ形を置き、切れ込みの両わきに渦を一つずつ、それぞれの渦から縁へ葉脈を六本引きます。切れ込みのわきから茎が外へ出て、左へ回り込み、先のとがった角の形で終わります。枝が反対の向きに輪に沿って伸び、輪で切られた片葉につながります。片葉の裂片は内側を向きます。",
  },
  measured: "Measured from the book's cell at the frame's full size, in grid units of 1.5 pixels, the outer edge of the ring 98 units from the centre. The cell is drawn freehand and printed turned about 4 degrees, and its three parts differ; the drawing takes the part whose leaf points down, stood upright, and repeats it by thirds of a turn. In those units a leaf has its tip 5 from the centre and its notch 55. Each half is a round lobe of 21.5 about a point 16 to the side and 41 out, with a side ruled from the tip to touch it. The bud on the middle line runs from 10 to 45 out and is 5 wide either side, between two circles of 33 about points 28 to either side and 27.5 out. A curl of 6 stands 12 to the side and 48 out, open at 80 degrees below the level line and hooked at 215 degrees into an eye of half its size, and six veins run from it to the edge, ruled 70 long so that each passes it: the book bows them, the drawing rules them straight, 26 degrees apart from 17 degrees off the line to the tip. The stalk leaves beside the notch as a neck from 3.5 to 10.5 right of the middle line and sweeps left as a horn between a circle of 43 about the point 16.5 left and 52 down and a circle of 33.5 about the point 21.5 left and 55 down, to a point on the outer one 146 degrees round from the level line on the right. The halves of a leaf lap 0.3 over the middle line and the stalk's foot laps 1.5 into the branch, so that no hairline shows between them. A branch 6 wide runs along the ring from straight below the centre to 33 degrees further round, with a thinner 4 wide tail 12 degrees back the other way under the stalk's foot, to the clipped half leaf, whose tip and notch stand 95 from the centre, just inside the ring, 30 and 57 degrees below the level line on the right: the same half leaf at 0.88 of the size, without the bud. The ring is 2.5 wide in the cell and is drawn solid with the branches, which run into it, so it is not the package's separate ring and the crest's frame stays none. Every white line is 1.6, the package's hair weight, because the book prints the crest in outline and shows no width for them.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, second row, fourth column from the right: 三ッワリ立葵", ja: "左頁、二段目、右から四列目「三ッワリ立葵」" }, read: "2026-12-06", measured: true },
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
  construction: { en: "Three hollyhock leaves turn sideways around an open centre. Each leaf has a sweeping stem and a short curling tendril by the round outer edge.", ja: "葵の葉を三枚、開いた中心のまわりに横向きに回します。葉から長い茎を伸ばし、丸い外縁には先を巻いた短い蔓を添えます。" },
  measured: "The sideways leaves lie nearer the round edge, with curling tips following the enclosing curve. The printed centre is open. There is no separate hub.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, fourth row, fourth column from the right: 三ッつるあふひ丸", ja: "左頁、四段目、右から四列目「三ッつるあふひ丸」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuTsuruAoiMaruBuild(c);
  },
});
