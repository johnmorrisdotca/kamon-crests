import { mizuNiAoiBuild } from "./drawn/mizu-ni-aoi.ts";
import { kenMitsuAoiBuild } from "./drawn/aoi-three-swords.ts";
import { itowaNiItsutsuUraAoiBuild } from "./drawn/aoi-variants.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";
import { mutsuAoiGurumaBuild } from "./drawn/aoi-leaf-wheel.ts";
import { matsubaAoiBuild } from "./drawn/aoi-pine-needle.ts";
import { mitsuTsuruAoiBuild } from "./drawn/aoi-vine-leaves.ts";
import { futabaFuriwakeAoiBuild } from "./drawn/aoi-furiwake.ts";
import { hanatsukiItsutsuAoiBuild } from "./drawn/aoi-flower-wheel.ts";
import { hosowaNiHanaTachiAoiBuild } from "./drawn/aoi-flower-standing.ts";
import { itsutsuKenAoiBuild } from "./drawn/aoi-five-swords.ts";
import { tachiAoiBishiBuild } from "./drawn/aoi-standing-lozenge.ts";
import { uraHanaAoiBuild } from "./drawn/aoi-flower-back.ts";

export const itowaNiItsutsuUraAoi = defineCrest({
  id: "itowa-ni-itsutsu-ura-aoi",
  name: { en: "Five reverse hollyhocks in a thread ring", ja: "糸輪に五つ裏葵" },
  reading: "いとわにいつつうらあおい",
  romaji: "itowa ni itsutsu ura aoi",
  frame: "ring-thread",
  motifs: [{ motif: "hollyhock", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["糸ワニ五ッうらあふひ"],
  construction: { en: "Five pointed leaves turn around a round centre, with twin curled cuts at each leaf’s base. Two fine stems connect each leaf to the centre, and a thread ring encloses the design.", ja: "先のとがった葉を五枚、丸い中心のまわりに回して置きます。葉の根元を内へ巻く形に二つずつ白く抜き、葉と中心を細い茎二本でつなぎ、全体を糸輪に収めます。" },
  measured: "The printed reverse leaves have little interior detail beyond paired curls and narrow stalks. Their pointed tips nearly touch the thin ring. The drawing evens their turns and uses the package’s thread ring.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, second row, first column from the right: 糸ワニ五ッうらあふひ", ja: "右頁、二段目、右から一列目「糸ワニ五ッうらあふひ」" }, read: "2026-11-26", measured: true },
  build(c) {
    itowaNiItsutsuUraAoiBuild(c);
  },
});

export const kenMitsuAoi = defineCrest({
  id: "ken-mitsu-aoi",
  name: { en: "Three hollyhock leaves with swords", ja: "剣三つ葵" },
  reading: "けんみつあおい",
  romaji: "ken mitsu aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["けん三ッあふひ"],
  construction: {
    en: "Three hollyhock leaves point outward around a round centre, a third of a turn apart, each on a short stalk. A flared blade projects between each pair of leaves, a white line between it and the leaves. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "丸い中心のまわりに葵の葉を三枚、3分の1回転ずつ向きを変えて置き、葉先を外に向け、短い茎で中心につなぎます。となり合う葉の間には、先が広がった剣を一本ずつ伸ばし、葉との間に細い白線を残します。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from けん三ッあふひ in frame 36 of the 1892 crest book (left page, first row, second column from the right), at the frame's full size. The unit is a hundredth of the leaf tips' reach from the middle, 1.6 pixels of the frame. Three leaves point outward at even thirds of a turn, the first upright, about a round middle; between them are three blades with narrow necks and wide shoulders. The blades, the stalks and the middle are as they were, except that a blade now stops a white line short of the lobes either side of it and a stalk ends 1 past the foot of the notch between the lobes, in the leaf's ink. The leaf is read from the top leaf, about the point between its two curls, which stands 43 from the middle. Its tip is 57 above that point. Each lobe is a circle of radius 27 about a point 22 to the side and 10 up. The curl is a circle of radius 6, read about a point 9 to the side and struck 9.5 to the side. The cell's bud runs from about 2 to 53 above the point between the curls and is 10 wide; here it is drawn from 5 to 51, so that the white line round it stays inside the tip and clear of the curls. Six blades a side point from the curl 15, 35, 55, 75, 95 and 120 degrees from the middle line, read as evenly spread. The book draws each vein as a small pointed blade, about a fifth to a quarter as wide as it is long. Here a blade is the lens between two equal arcs on its line from the curl, 0.22 as wide as it is long, starting 6 beyond the curl's circle, with a white line round it that ends a white line short of the leaf's edge: the same blade as 三つ蔓葵's, whose 0.22 and 6 were read from that crest's own cell in this frame. The book's blades are of several lengths and fill the leaf more closely. The book draws each curl as an open scroll; here the curl is a struck arc with a hook, every white line the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, first row, second column from the right: けん三ッあふひ", ja: "左頁、一段目、右から二列目「けん三ッあふひ」" }, read: "2026-12-06", measured: true },
  build: kenMitsuAoiBuild,
});

export const mutsuAoiGuruma = defineCrest({
  id: "mutsu-aoi-guruma",
  name: { en: "Six hollyhocks in a wheel", ja: "六つ葵車" },
  reading: "むつあおいぐるま",
  romaji: "mutsu aoi guruma",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ葵車"],
  construction: {
    en: "Six hollyhock leaves point outward around a round hub, a sixth of a turn apart, a white line between neighbours. Two slender spokes run from the hub to each leaf. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "六枚の葵の葉を、丸い中心のまわりに6分の1回転ずつ向きを変えて、葉先を外へ向けて置きます。となり合う葉の間には細い白線を残します。中心から葉ごとに細いスポークを二本ずつ伸ばします。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 六ッ葵車 in frame 36 of the 1892 crest book (left page, first row, first column from the right), at the frame's full size. The unit is 1.63 pixels of the frame: the leaf tips stand 97 from the middle. Six leaves point outward at even sixths of a turn, the first upright, about a round middle of radius 16, with two thin spokes to each leaf; the spokes and the middle are as they were, each spoke ending on the circle of the lobe it meets. The leaf is read from the top leaf, about the point between its two curls, which stands 63.5 from the middle. Its tip is 33.5 above that point. Each lobe is a circle about a point 17.5 to the side and 4.5 up; the book's is about 19 in radius and touches its neighbour's, and it is struck 18 so that a white line parts one leaf from the next. The side ruled from the tip to touch the lobe leaves the middle line at about 63 degrees, as the cell's does. The curl is a circle of radius 5, read about a point 8 to the side and 1.5 down and struck about a point 8.5 to the side and 1 down. The cell's bud is white and runs from about 2.5 to 31.5 above the point between the curls, about 9 wide; here it is drawn from 4 to 29 and 9 wide, so that the white line round it stays inside the tip and clear of the curls. Five blades a side point from the curl 22, 45, 68, 92 and 120 degrees from the middle line, read as evenly spread. The book draws each vein as a small pointed blade, about a fifth to a quarter as wide as it is long. Here a blade is the lens between two equal arcs on its line from the curl, 0.22 as wide as it is long, starting 6 beyond the curl's circle, with a white line round it that ends a white line short of the leaf's edge: the same blade as 三つ蔓葵's, whose 0.22 and 6 were read from that crest's own cell in this frame. The book's blades are of several lengths and fill the leaf more closely. The book draws each curl as an open scroll; here the curl is a struck arc with a hook, every white line the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, first row, first column from the right: 六ッ葵車", ja: "左頁、一段目、右から一列目「六ッ葵車」" }, read: "2026-12-06", measured: true },
  build: mutsuAoiGurumaBuild,
});

export const matsubaAoi = defineCrest({
  id: "matsuba-aoi",
  name: { en: "Pine-needle hollyhock", ja: "松葉葵" },
  reading: "まつばあおい",
  romaji: "matsuba aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["松葉あふひ"],
  construction: { en: "Two heart-shaped leaves face away from each other. Their crossing stems enclose a long pine-needle opening and spread into two short branches at the foot.", ja: "心形の葉を二枚、葉先を外に向けて置きます。交差する茎の間を松葉のように細長く白く抜き、根元から短い枝を二本広げます。" },
  measured: "The two leaves have different sizes in the print. The larger leaf points to the lower left, while the shorter one points to the lower right. The drawing retains that balance, the open space between the two curved stalks and the flared foot.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, first row, first column from the right: 松葉あふひ", ja: "左頁、一段目、右から一列目「松葉あふひ」" }, read: "2026-11-27", measured: true },
  build: matsubaAoiBuild,
});

export const mitsuTsuruAoi = defineCrest({
  id: "mitsu-tsuru-aoi",
  name: { en: "Three vining hollyhocks", ja: "三つ蔓葵" },
  reading: "みつつるあおい",
  romaji: "mitsu tsuru aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッつるあふひ"],
  construction: {
    en: "Three hollyhock leaves point outward around a round centre, a third of a turn apart, each on a short stalk that widens between two ruled lines up to the leaf, a white line short of it. Between each pair a long tendril leaves the centre, bends outward, rolls over into a scroll and turns in under itself to end in a round knob, a white line between it and the leaves. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "丸い中心のまわりに葵の葉を三枚、3分の1回転ずつ向きを変えて置き、葉先を外へ向け、短い茎で中心につなぎます。茎は定規で引いた二本の線の間で葉に向かって広がり、葉の手前に細い白線を残します。となり合う葉の間に、中心から長い蔓を伸ばし、外へ曲げてから巻き上げて渦にし、内側へ巻き込んで先を丸い玉で終えます。蔓と葉の間にも細い白線を残します。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 三ッつるあふひ in frame 36 of the 1892 crest book (left page, fourth row, second column from the right), at the frame's full size. The unit is a hundredth of the leaf tips' reach from the middle, 1.58 pixels of the frame. Three leaves point outward at even thirds of a turn, the first upright, about a round middle; between them three tendrils leave the middle and end in scrolls, drawn in the book as bands between two lines and here as one black band each. The middle, the stalks and the tendrils are read from the cell on the page's scale (the tips' reach 96), each line at the middle of the book's printed line. The middle is a circle of radius 14 (the book's, read all round, is 14.0, its centre 2 below the leaves' middle). A stalk is the space between two lines that cross 7 out on the leaf's line and spread 40 degrees either side of it (the book's sides lean 36 and 45 degrees and are 11.6 apart 14 out), from the middle up to the leaf's lobes, where it stops a white line short of them: the book's two lines run from its middle to the leaf's lower edge, which they meet about 13 left and 10 right of the leaf's line, 22 out, and the leaf's notch closes the stalk above. A tendril is read from the upper right one, the one at two o'clock. It leaves the middle between 19 and 48 degrees above the level line, and its long arc starts 8 out, inside the middle; its band 6.3 to 7.9 wide along its length: drawn 7 wide throughout. Its middle line runs on a long arc, read along ten points as a circle of radius 120 to within 0.9, which touches the scroll 25 degrees below the scroll's level line (read as 24.8); the scroll's middle line is a circle of radius 17 about a point 75 out and 5 to its left (in the tendril's own frame, pointing out), read along six points to within 0.2. Past the top of the scroll the band turns in on a circle of radius 7 that touches it inside at 188 degrees from the scroll's level line (read as 187.8), read as 10.5 to its outer edge along six points to within 0.35, and ends, 30 degrees below that circle's level line, in a knob of radius 6 that touches the band's outer edge there, as the book's line closes round a knob of about 5.9 there. The book's lower tendril is the upper right one turned a third of a turn; its upper left one is that mirrored, curling the other way. Here all three are the one tendril turned, so the upper left curls as the other two do. The book's crest stands off the centre of its cell and its three leaves differ a little; they are drawn alike. The leaf is read from the top leaf, about the point between its two curls, which stands 44 from the middle. Its tip is 56 above that point. Each lobe is a circle of radius 25 about a point 20 to the side and 2 up. The curl is read as about 6.5 in radius about a point 7 to the side, and struck 6 about a point 8.3 to the side so that the curls' white lines stay clear of each other and of the bud. The cell's bud runs from about 6 to 53 above the point between the curls and is 12 wide; here it is drawn from 7 to 50, so that the white line round it stays inside the tip and clear of the curls. The book draws each vein as a pointed blade. In the top leaf five blades a side point about 16, 48, 70, 92 and 114 degrees from the middle line, each between a fifth and a quarter as wide as it is long. Here a blade is the lens between two equal arcs on its line from the curl, 0.22 as wide as it is long, starting 6 beyond the curl's circle, with a white line round it that ends a white line short of the leaf's edge. The book's blades are of several lengths and fill the leaf more closely. The book draws each curl as an open scroll; here it is a struck arc with a hook. Every white line is the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, fourth row, second column from the right: 三ッつるあふひ", ja: "左頁、四段目、右から二列目「三ッつるあふひ」" }, read: "2026-12-06", measured: true },
  build: mitsuTsuruAoiBuild,
});

export const mizuNiAoi = defineCrest({
  id: "mizu-ni-aoi",
  name: { en: "Hollyhock in running water", ja: "水に葵" },
  reading: "みずにあおい",
  romaji: "mizu ni aoi",
  frame: "none",
  motifs: [
    { motif: "hollyhock", count: 3, arrangement: "triangle" },
    { motif: "stream", count: 1, arrangement: "single" },
  ],
  families: [],
  aliases: ["水ニあふひ"],
  construction: {
    en: "Three veined hollyhock leaves stand on the upper bank of a stream. Two ribbons make the same round turns beneath them.",
    ja: "葉脈のある葵の葉を三枚、水の流れの上の岸に立てます。その下で水の帯二本が同じ円弧を通って折り返します。",
  },
  measured: "The three leaf stations, rooted stalks and two bends were measured from the 1892 cell. The side leaves mirror one another. Every stem joins the top rail, and all four stream rails carry through both turns.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "right page, third row, fourth column from the right: 水ニあふひ", ja: "右頁、三段目、右から四列目「水ニあふひ」" }, read: "2026-11-27", measured: true },
  build: mizuNiAoiBuild,
});

export const futabaFuriwakeAoi = defineCrest({
  id: "futaba-furiwake-aoi",
  name: { en: "Two parted hollyhock leaves", ja: "二葉振り分け葵" },
  reading: "ふたばふりわけあおい",
  romaji: "futaba furiwake aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二葉ふりわけ葵"],
  construction: {
    en: "Two hollyhock leaves stand side by side inside a ring, the left one tip up and the right one tip down, each leaning a little. Each leaf's stalk leaves its notch, sweeps round between two circles and runs into the ring, so that the ring and the two stalks are one piece: the right leaf's stalk goes up and round to the left, the left leaf's down and round to the right. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "輪の中に葵の葉を二枚、横に並べます。左の葉は葉先を上へ、右の葉は葉先を下へ向け、どちらも少し傾けます。それぞれの葉の切れ込みから茎を出し、二つの円の間を弧を描いて回して輪につなぎます。輪と二本の茎は一つの形になります。右の葉の茎は上から左へ、左の葉の茎は下から右へ回ります。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 二葉ふりわけ葵 in frame 36 of the 1892 crest book (left page, fourth row, first column from the right), at the frame's full size. The unit is 1.69 pixels of the frame: the ring's outer line is 96 from the middle. The book's circle is flattened against the top of its cell (92 up, 96 down and to each side); it is drawn round. The ring's inner line is read 86 to 87 from the middle on the left, the right and the bottom, and drawn 86.5. The cell is the same turned half a turn, and each number is the mean of its two halves. The point between a leaf's curls is read 41 left and 19 down for the left leaf and 43 right and 14 up for the right one, and drawn 41 and 16.5. The tips are 46.7 and 47.2 from there, leaning 10 and 5 degrees: drawn 47 and 7 degrees. A leaf is 81 to 85.5 wide, its lobes end about 16.5 below the point between the curls and its notch is about 9 below it: a lobe is a circle of radius 24 about a point 17.5 to the side and 7.5 up. The curls are about 5 in radius, 9.5 to each side. The bud is about 9 wide and runs from about 8 above the point between the curls to the tip; here it is drawn from 6 to 42, so that the white line round it stays inside the tip. The book's leaf sides bow outward and its blades are of several lengths; here a side is ruled from the tip to touch the lobe, and the six blades a side are the pointed blades of 立ち葵, 0.22 as wide as they are long and starting 6 beyond the curl's circle. In the book the two leaves' outlines touch at the middle and touch the ring's inner line; here a white line parts them. Each stalk is the space between two circles, read along the middle of the book's two lines. The right leaf's stalk in the book runs lower than the left leaf's does when that is turned half a turn, by up to 12 at its middle; the mean of the two is drawn. The stalk's middle line, read through seven points, is a circle of radius 98 about a point 43 left and 24 down, to within 1. The stalk is 6 to 7 wide at the leaf and 8 to 8.5 at the ring: its outer side is a circle of radius 102 about that point, and its inner side a circle of radius 94 about a point 2 to the right of it. The stalks stop a white line short of the lobes, as 立ち葵's stems do. Every white line is the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, fourth row, first column from the right: 二葉ふりわけ葵", ja: "左頁、四段目、右から一列目「二葉ふりわけ葵」" }, read: "2026-12-21", measured: true },
  build: futabaFuriwakeAoiBuild,
});

export const hanatsukiItsutsuAoi = defineCrest({
  id: "hanatsuki-itsutsu-aoi",
  name: { en: "Five hollyhock leaves with flowers", ja: "花付き五つ葵" },
  reading: "はなつきいつつあおい",
  romaji: "hanatsuki itsutsu aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["花附五ッ葵"],
  construction: {
    en: "Five hollyhock leaves point outward around a round centre, a fifth of a turn apart, and a flower stands between each pair. Two thin spokes run from the centre to each leaf. Each flower stands on a straight stalk that opens into two pointed wings, with a pointed petal between them, a white line inside the wings and a small ring for its eye. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "丸い中心のまわりに葵の葉を五枚、5分の1回転ずつ向きを変えて、葉先を外へ向けて置き、となり合う葉の間に花を一つずつ置きます。中心から葉ごとに細いスポークを二本ずつ伸ばします。花は、まっすぐな茎の先が左右にとがって広がり、その間に先のとがった花びらを一枚立てます。広がりの内側に細い白線を一本残し、中に小さな輪の目を置きます。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 花附五ッ葵 in frame 37 of the 1892 crest book (right page, third row, first column from the right), at the frame's full size. The unit is 1.7 pixels of the frame: the five leaf tips stand 92 to 100 from the middle of the round centre, 96 at the mean. Five leaves point outward at even fifths of a turn, the first upright, and five flowers stand between them. The book's are uneven and its bottom flower is cut short by the cell's edge; the five of each are drawn alike. The centre is an open ring about 14 in radius in the book, drawn here as a black disc, as in 六つ葵車. The leaf is read from the top, right and lower right leaves, about the point between its two curls, which stands 54 to 60 from the middle: drawn 56. Its tip is 36 to 42 beyond that point: drawn 40. A leaf is 56 to 61 wide and its lobes end 7 to 10 behind the point between the curls: a lobe is a circle of radius 16.5 about a point 12.5 to the side and 7 out (the top leaf's, read along five points, is about 17 about a point 13 to the side and 7 out). The curls are about 4 in radius, 6.5 to each side. The bud is about 7.5 wide and runs from about 4 beyond the point between the curls to the tip; here it is drawn from 4 to 35. Five blades a side point from the curl 22, 45, 68, 92 and 120 degrees from the middle line, read as evenly spread, as in 六つ葵車; a blade is 0.22 as wide as it is long and starts 5 beyond the curl's circle. The book's leaf sides bow outward a little; here a side is ruled from the tip to touch the lobe. The book draws two lines from the centre to each leaf, 7 to 12 apart, which run on into the leaf's curls; they are drawn as two thin spokes, 2.4 wide, 8 apart at the centre and 11 at the leaf, each ending on the circle of the lobe it meets, as in 六つ葵車. The book draws each flower's stalk as two lines 4 to 5 apart that open into the flower's sides; it is drawn as one black stalk 4.5 wide. The flower is read from the five in the cell, each about its own stalk. The stalk opens 61 from the middle. The wings' ends stand 21 to 25 to the side and 77 to 84 out: drawn 23 and 79.5. The corners between the wings and the petal stand 6 to 9.5 to the side and 80 to 83 out: drawn 8.5 and 81.5. The petal's point is 89 to 94 out: drawn 93. The flower's edges are ruled. The book draws a second line inside the wings, about 4 in from their inner edges and closing on the wings' ends; here it is one white line from the middle line, 66.5 out, toward each wing's end, stopping 7 short of it so that no thin ink is left. The eye is a small ring about 4.5 in radius, 78 out; the book's eyes each hold a small mark, no two alike, which is left out. Every white line is the package's hair weight, 1.6 on the page.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, third row, first column from the right: 花附五ッ葵", ja: "右頁、三段目、右から一列目「花附五ッ葵」" }, read: "2026-12-22", measured: true },
  build: hanatsukiItsutsuAoiBuild,
});

export const hosowaNiHanaTachiAoi = defineCrest({
  id: "hosowa-ni-hana-tachi-aoi",
  name: { en: "Flowering standing hollyhock in a fine ring", ja: "細輪に花立ち葵" },
  reading: "ほそわにはなたちあおい",
  romaji: "hosowa ni hana tachi aoi",
  frame: "ring-thin",
  motifs: [{ motif: "hollyhock", count: 2, arrangement: "upright" }],
  families: [],
  aliases: ["細わに花立葵", "細花立葵"],
  construction: {
    en: "A ring encloses a standing hollyhock in flower. An upright stem rises from a level foot to a five-pointed star flower, which has a dot and a curved line in it. A thin stalk goes on above the flower to a pointed bud at the top, with two round-edged lobes each side of it, one above the other. A curved branch each side of the stem, between two circles, rises from its own foot and carries a leaf that points outward. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "輪の中に、花をつけた立ち葵を置きます。平らな根元からまっすぐな茎を立て、その先に五つのとがりを持つ星形の花を置き、花の中に点を一つと曲がった線を一本残します。花の上には細い茎をのばし、いちばん上に先のとがったつぼみを置き、茎の両側に縁の丸い裂片を上下に二つずつ並べます。茎の両側には、二つの円の間を通る曲がった枝をそれぞれの根元から立て、葉先を外へ向けた葉を一枚ずつつけます。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 細わに花立葵 in frame 36 of the 1892 crest book (left page, third row, second column from the right), at the frame's full size. The unit is 1.65 pixels of the frame. The ring's two lines are read 92.6 and 80.2 from the middle at their middles and about 2.6 thick, so the ring is 12.4 to 15 of 93.9 wide; it is drawn 14 wide where the layout circle is 96, which is 0.146 of the radius, at the cell's width and not the package's thin ring. In the cell the top bud and both leaf tips touch the ring's inner line; here the hollyhock is made smaller, 0.975 of its cell size on the page, so that its farthest point, the top bud's point 80.5 up, meets the package's white inside the ring. The cell's drawing leans about 3 degrees to the left at the top and its two sides differ; it is drawn upright, and each number is the mean of the two sides. A leaf is read 49 long on the left and 55 on the right, 68 to 73 across, with the point between its curls 43 and 35.5 from the upright line: drawn with that point 39.25 out and 2 up, the leaf turned 86 degrees from upright, its tip 40.5 beyond the curls, a lobe of 24.5 about a point 11 to the side and 14 toward the tip, and a curl of 5.5 about a point 10 to the side. The veins are the six pointed blades a side that 立ち葵 has. The upright stem is 8 to 10 wide, drawn 8.5, from a level foot 70 down to the flower's lower notch. A branch's edge nearer the stem is read 19 from the upright line at its foot 67 down, 8 at its nearest 31 down and 17.75 at 2 down, and drawn on a circle of 62 about a point 70 out and 31 down; its other edge is read 34.5, 17 and 30.5 at the same heights and drawn on a circle of 43.75 about a point 60.75 out and 32 down. The right branch touches the stem in the cell and the left one stands 5 clear; both are drawn 3.75 clear. The flower's five points are read 21 to 27 from its middle, 19 up, and its notches 11.5 to 15.7; it is drawn as an even star of 24 and 13.5, with the cell's dot and curved line as a white dot and a white line. Above it the cell's two-line stalk, 3 to 4 wide, is drawn black, 4 wide, to a pointed bud from 65.5 to 80.5 up and 8 either side. The four lobes beside the stalk have wavy edges in the cell; each lower one is drawn as two round bumps (13.5 about a point 13 out and 41.5 up, 12 about a point 11 out and 52.5 up) and each upper one as one (14.5 about a point 10 out and 66.5 up) cut level 74 up, parted at 57.5 up. A white line parts the lobes from the stalk, the flower, the bud and each other, the stem from the flower and each branch from its leaf, where the cell's outlines touch. A leaf's sides are ruled from the tip to touch the lobes, where the cell's bow out a little.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, third row, second column from the right: 細わに花立葵", ja: "左頁、三段目、右から二列目「細わに花立葵」" }, read: "2026-12-22", measured: true },
  build: hosowaNiHanaTachiAoiBuild,
});

export const itsutsuKenAoi = defineCrest({
  id: "itsutsu-ken-aoi",
  name: { en: "Five hollyhock leaves with swords", ja: "五つ剣葵" },
  reading: "いつつけんあおい",
  romaji: "itsutsu ken aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 5, arrangement: "radial" }, { motif: "sword", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッけん葵"],
  construction: {
    en: "Five hollyhock leaves point outward around a round centre, a fifth of a turn apart. Two thin spokes run from the centre to each leaf. A sword projects between each pair of leaves: it flares from a narrow neck to wide shoulders and comes to a point, a white line between it and the leaves. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "丸い中心のまわりに葵の葉を五枚、5分の1回転ずつ向きを変えて、葉先を外へ向けて置きます。中心から葉ごとに細いスポークを二本ずつ伸ばします。となり合う葉の間には剣を一本ずつ伸ばします。剣は細い根元から肩へ向かって広がり、先をとがらせ、葉との間に細い白線を残します。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 五ッけん葵 in frame 36 of the 1892 crest book (left page, second row, first column from the right), at the frame's full size. The unit is 1.75 pixels of the frame: the five leaf tips stand 91 to 106 from the middle of the round centre, about 98 at the mean, drawn 97.5. Five leaves point outward at even fifths of a turn, the first upright, and five swords stand between them. The book's are uneven and its top leaf is cut short by the cell's edge; the five of each are drawn alike, each number the mean of the five. The centre is an open ring about 10 in radius in the book, drawn here as a black disc of 10.5, as in 剣三つ葵. The point between a leaf's curls is read 52 to 65 from the middle, drawn 58.5. A leaf is read 54 to 57 across, with the backs of its lobes 11.5 behind the point between its curls and its notch 5 behind: each lobe is a circle of 16 about a point 12 to the side and 5 out, and the curl a circle of 4.5 about a point 7 to the side. The bud is 7 wide. The veins are six pointed blades a side, spread as in 剣三つ葵. The book draws two lines from the round centre to each leaf, about 5 apart at the centre and 18 to 23 apart where they meet the lobes; they are drawn as two thin spokes that end on the lobes' circles, as in 六つ葵車. A sword's shoulders are read 75 to 89 from the middle and 9 to 17 degrees either side of its middle line, drawn 81.5 and 11.9 degrees (16.8 to the side, 79.7 out); its point is read 88 to 97 out, drawn 92.5. Its side is read 1.9 from its middle line 19 out, 4.6 at 36 and 8.1 at 56, and drawn as one arc of radius 200 from the neck to the shoulder; the shoulder is ruled straight to the point, as the cell draws it. In the cell the swords touch the leaves beside them; here they stand about a white line clear. A leaf's sides are ruled from the tip to touch the lobes, where the cell's bow out a little.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, second row, first column from the right: 五ッけん葵", ja: "左頁、二段目、右から一列目「五ッけん葵」" }, read: "2026-12-22", measured: true },
  build: itsutsuKenAoiBuild,
});

export const tachiAoiBishi = defineCrest({
  id: "tachi-aoi-bishi",
  name: { en: "Standing hollyhock lozenge", ja: "立ち葵菱" },
  reading: "たちあおいびし",
  romaji: "tachi aoi bishi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["立あふひびし", "立葵菱"],
  construction: {
    en: "A standing hollyhock drawn to fill a lozenge. The top leaf points up and a leaf each side points outward, a little down. An upright stem runs from the top leaf to the point of the foot, and a curved branch each side, between two circles, runs from the stem to the side leaf's notch. Below the branches the foot is one piece that comes to a point at the bottom, each of its edges ruled from the point to the side leaf. A leaf is a heart: a round lobe each side of the stem and a side ruled from the tip to touch each lobe. A small curl stands beside the stem in each lobe, pointed blades fan from the curl toward the edge with a white line round each, and a bud lies on the middle line.",
    ja: "菱形におさまるように描いた立ち葵です。上の葉は葉先を上へ、左右の葉は葉先を外へ、少し下へ向けます。まっすぐな茎を上の葉から根元の先まで通し、その両側に、二つの円の間を通る曲がった枝を茎から左右の葉の切れ込みまで伸ばします。枝の下の根元は一つの形で、下で一点にとがり、その縁は先から左右の葉まで定規で引きます。葉はハート形で、茎の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片の中の茎のそばに小さな渦を一つずつ置き、渦から葉の縁へ向けて先のとがった葉脈を扇のように並べ、それぞれを細い白線で囲み、中央の線の上につぼみ形を置きます。",
  },
  measured: "Measured from 立あふひびし in frame 36 of the 1892 crest book (left page, third row, fourth column from the right), at the frame's full size. The unit is 1.7 pixels of the frame. The cell's upright line stands 2.5 to the left of its middle, and each number is the mean of the two sides. The top leaf's tip is read 81 up and the point of the foot 77 down; the side leaves' tips 89.5 and 92.5 out and 3 down. The crest is set down 2.9 so that its height is centred, and its farthest points, the side leaves' tips, are drawn on the layout circle. The three leaves are drawn as one leaf, the mean of the three: the top leaf is read 49 from the point between its curls to its tip and 73 across, the side leaves 51.75 and 68, drawn 50.8 and 69.6, with a lobe of 22.5 about a point 12.3 to the side and 10 toward the tip, and a curl of 5.5 about a point 8 to the side. The point between the top leaf's curls stands 32 up; a side leaf's stands 39.25 out and 1.5 down, and the leaf is turned 91.5 degrees from upright, its tip a little down as in the cell. The veins are the six pointed blades a side that 立ち葵 has. The upright stem is 10 wide. A branch's upper edge is read 2 up at 27.5 out, 5.5 down at 13.5 out and 14.5 down at 7 out, and drawn on a circle of 27 about a point 32 out and 24 down, which touches the stem's side. The round line under each side leaf is read as a circle of 17.5 about a point 31 out and 21.5 down; the area the print shuts in between it and the leaf's lower lobe is ground, and the branch is the band between the two circles. Below the branches the foot is one black piece with the stem; each of its edges is ruled from its point to the side leaf, rising 0.764 for each 1 out (0.848 on the left and 0.685 on the right in the cell). The cell draws the stem's right line down to the foot's point and its left line only to 31 down: the white line on the right runs to the foot's edge and the one on the left stops 31 down. A white line parts the stem from the top leaf and each branch from its leaf, where the cell's outlines touch. A leaf's sides are ruled from the tip to touch the lobes, where the cell's bow out a little.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, third row, fourth column from the right: 立あふひびし", ja: "左頁、三段目、右から四列目「立あふひびし」" }, read: "2026-12-22", measured: true },
  build: tachiAoiBishiBuild,
});

export const uraHanaAoi = defineCrest({
  id: "ura-hana-aoi",
  name: { en: "Hollyhock flower from behind", ja: "裏花葵" },
  reading: "うらはなあおい",
  romaji: "ura hana aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うら花あふひ"],
  construction: {
    en: "A hollyhock flower seen from behind, round, with six petals. Three front petals point up, lower right and lower left, each with a pointed tip on the rim, round shoulders and straight sides. Three back petals show between them. Every petal has a pointed middle rib and four veins each side, all white lines. In the middle is the calyx: a triangle with a round bump on each side, three pointed sepals that run from the round centre to its corners, and a short mark under each bump.",
    ja: "後ろから見た葵の花です。丸い形で、花びらは六枚です。手前の三枚は上、右下、左下を向き、先は縁の上でとがり、肩は丸く、わきはまっすぐです。その間に奥の三枚が見えます。どの花びらにも、先のとがった中央の筋と、左右に四本ずつの筋があり、すべて白い線で表します。まん中にはがくを置きます。がくは三角形で、三つの辺に丸いふくらみが一つずつあり、丸い中心から三つの角へ先のとがったがく片が伸び、それぞれのふくらみの下に短いしるしがあります。",
  },
  measured: "Measured from うら花あふひ in frame 36 of the 1892 crest book (left page, second row, second column from the right), at the frame's full size. The unit is 1.75 pixels of the frame. The cell's upright line stands 1.5 to the left of its middle. The flower is round: its rim is read 86 to 97 from the middle, cut by the cell's edge at the top and the bottom, and drawn as one circle of 92. Six petals fill it. Three front petals point up, lower right and lower left, their tips on the rim (read 92 to 97 out); three back petals show between them, their tips on the rim a sixth of a turn round (read 86 to 91 out). The three of each are drawn alike, each number the mean of what could be read of the three. A front petal's edge is read from its tip to a shoulder 35.5 to the side and 69 out, nearly straight on the top petal and bowed on the lower left one, and drawn as an arc of radius 100; from the shoulder it is ruled to the corner of the calyx, 50 out on the back petal's middle line. The calyx is a triangle through those three corners, with a low point ruled on the middle of each side: the point is read 39.5, 44.6 and 44.7 out (the top one is squashed by the cell's edge) and drawn 43, and its sides meet the triangle's side 27.6 from the middle of that side. A pointed sepal runs from the round centre to each corner; the bottom one is 20 wide and the upper two 11 in the cell, and all three are drawn 12 wide with a white line down the middle. The round centre is a circle of 11.5. Under each low point the cell has a short thick mark from about 14.5 to 26 out, drawn as a small white pointed shape. A front petal's middle rib is a pointed shape 8 wide from 47 to 88 out, and it has four veins each side, each ruled through its two ends as read on the top and lower left petals, from the calyx's low point outward. A back petal's middle rib is read as two lines that open from its tip, 10 to 15 apart at the calyx, and drawn as a pointed shape 11 wide from 55 to 89 out; its four veins each side run beside its middle line, 12.5, 23, 32.5 and 40 to the side, from the front petal's edge to a circle of 85. Petal edges, veins and the lines round the ribs, the sepals, the calyx and the centre are white lines of one width in solid ink. The cell's lines are drawn freehand and bow; here the veins and the calyx are ruled.",
  source: { ...SHINSEN_MONCHO, frame: 36, place: { en: "left page, second row, second column from the right: うら花あふひ", ja: "左頁、二段目、右から二列目「うら花あふひ」" }, read: "2026-12-22", measured: true },
  build: uraHanaAoiBuild,
});
