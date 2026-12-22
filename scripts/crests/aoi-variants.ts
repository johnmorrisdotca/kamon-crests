import { mizuNiAoiBuild } from "./drawn/mizu-ni-aoi.ts";
import { kenMitsuAoiBuild } from "./drawn/aoi-three-swords.ts";
import { itowaNiItsutsuUraAoiBuild } from "./drawn/aoi-variants.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";
import { mutsuAoiGurumaBuild } from "./drawn/aoi-leaf-wheel.ts";
import { matsubaAoiBuild } from "./drawn/aoi-pine-needle.ts";
import { mitsuTsuruAoiBuild } from "./drawn/aoi-vine-leaves.ts";
import { mitsuAoiBuild } from "./drawn/mitsu-aoi.ts";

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

export const mitsuAoi = defineCrest({
  id: "mitsu-aoi",
  name: { en: "Three hollyhocks", ja: "三つ葵" },
  reading: "みつあおい",
  romaji: "mitsu aoi",
  frame: "none",
  motifs: [{ motif: "hollyhock", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  construction: {
    en: "Three hollyhock leaves point outward around a round middle, a third of a turn apart, the first upright, each a white line from the next. A leaf is a heart: a round lobe each side of the middle line and a side ruled from the tip to touch each lobe. Beside the middle line in each lobe stands a small curl, and a white line runs from the curl round to the lobe's edge, so that a plain scroll lies along the foot of the leaf on each side. A pointed bud lies on the middle line. White veins run out from the point between the two curls and part in two near the edge, so that each side of the leaf is divided into five pointed blades. A short stem lies between the round middle and the foot of each leaf, a white line round it.",
    ja: "丸い中心のまわりに葵の葉を三枚、3分の1回転ずつ向きを変えて置き、葉先を外に向けます。一枚目はまっすぐ上に向け、となりの葉との間には白い線を一本分あけます。葉はハート形で、中央の線の両側に丸い裂片を一つずつ描き、葉先からそれぞれの裂片に接する直線を定規で引きます。それぞれの裂片には、中央の線のそばに小さな渦を一つ置き、渦から裂片の縁まで白い線を一本引いて、葉のつけ根の両側に巻いた形を作ります。中央の線の上には、先のとがったつぼみ形を一つ置きます。二つの渦の間の点から白い葉脈を外へ引き、縁の近くで二つに分けて、葉の片側を先のとがった五つの部分に分けます。丸い中心とそれぞれの葉のつけ根との間には短い茎を置き、まわりに白い線を残します。",
  },
  measured: "Measured from 三ッあふひ in frame 37 of the 1892 crest book (right page, first row, first column from the right), at the frame's full size. The unit is a hundredth of the leaf tips' reach from the middle, 1.62 pixels of the frame; the middle is the point the three tips stand evenly round, and the printed round middle sits about 3 off it. Three leaves point outward at even thirds of a turn, the first upright. The print's three leaves differ a little in size; the leaf is the mean of their six halves, each read about the leaf's own middle line. Its tip is drawn 98 from the middle (the print's drawn-out points reach about 99.5, and its sides, ruled on, meet at 96 to 97). The point between the two curls stands 38 from the middle (read 39.75, 37 and 36), so the tip is 60 above it. Each lobe is a circle about a point 21 to the side and 46 from the middle, fitted to the outer edge with a radius of 28.5 and drawn 28.1, so that two leaves stand exactly one white line apart where the book's touch. The curl is a circle of radius 7.5 about a point 11.5 to the side (read 6.5 to 8). The bud on the middle line was read from about 5 to 58 above the point between the curls and 15.5 wide between the middles of its lines; it is drawn from 5 to 56 and 14 wide, so that the white line round it stays inside the tip. The blades' tips on the edge were read 30.7, 46.2, 59.2, 71.9 and 87.1 degrees from the middle line, seen from the point between the curls, and are drawn evenly at 29, 43.5, 58, 72.5 and 87; a smaller tip at about 15 degrees is left out. A vein runs between two blades from the curl, parts in two 30 from the point between the curls (the print's part a little past half way to the edge) and runs to the tip either side; the bud's side parts at 26 in the same way. The scroll's tail runs from the curl's outer side to the lobe's edge about 42 to the side and 11 below the point between the curls (read 42.5 and 12.5), and a line on the middle line parts the two scrolls from the notch up to the foot of the bud, as in the cell. The round middle is a circle of radius 16.4, to the middle of the book's line. Six short lines join it to the leaves, 30 degrees either side of each leaf's line (read 32.5, 92.7, 157, 207.5, 280 and 329.5 degrees round from the upright); the space they bound between the middle and each leaf's notch is the stem, and the spaces between the leaves are left white. Every white line is the package's thread, 2.4, the width of the book's own line here (2 to 3). The bows of the veins and of the tail, how far a line is carried past the edge and where the first vein starts are how the leaf is drawn here, not readings. The heart, the curl with its half-size hook and the bud are struck as the hollyhock family's leaf is, from this cell's numbers. What differs from the cell: the book's blades lie over one another and are of several lengths, and here they are one even fan; the book draws each scroll as an open outline with a heavier head, and here it is the family's curl and one tail line; the book's lobes are a little flatter beneath with a small corner at the scroll's tip, and here they are round, so the notch stands about 3 nearer the middle and the stems are shorter than the book's; the three leaves are drawn alike.",
  source: { ...SHINSEN_MONCHO, frame: 37, place: { en: "right page, first row, first column from the right: 三ッあふひ", ja: "右頁、一段目、右から一列目「三ッあふひ」" }, read: "2026-12-22", measured: true },
  build: mitsuAoiBuild,
});
