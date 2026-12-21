import { korinSangaiMatsuBuild } from "./drawn/korin-sangai-matsu.ts";
import { maruNiSangaiMatsuBuild } from "./drawn/maru-ni-sangai-matsu.ts";
import { sangaiMatsuBuild } from "./drawn/sangai-matsu.ts";
import { mitsuKuromatsuBuild } from "./drawn/mitsu-kuromatsu.ts";
import { kuroMatsuBuild } from "./drawn/matsu-crowns.ts";
import { chuwaItsutsuMatsuBuild, hosowaMitsuMatsuBuild } from "./drawn/matsu-wheels.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";
import { mitsuWariKuroMatsuBuild } from "./drawn/matsu-needle-fans.ts";

export const kuroMatsu = defineCrest({
  id: "kuro-matsu",
  name: { en: "Black pine", ja: "黒松" },
  reading: "くろまつ",
  romaji: "kuro matsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["くろ松"],
  construction: { en: "A scalloped pine canopy and curved branch stand above a row of straight trunks.", ja: "丸い刻みのある松の冠と弧の枝を、まっすぐ並ぶ幹の上に置きます。" },
  measured: "The spreading crown and raised central rib follow the plain pine. An array of vertical barred trunks replaces the broad foot.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, first row, second column from the right: くろ松", ja: "左頁、一段目、右から二列目「くろ松」" }, read: "2026-11-26", measured: true },
  build(c) {
    kuroMatsuBuild(c);
  },
});

export const chuwaItsutsuMatsu = defineCrest({
  id: "chuwa-itsutsu-matsu",
  name: { en: "Five pines in a medium ring", ja: "中輪五つ松" },
  reading: "ちゅうわいつつまつ",
  romaji: "chūwa itsutsu matsu",
  frame: "ring-medium",
  motifs: [{ motif: "pine", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["中ワ五ッまつ"],
  construction: { en: "Five pine crowns fill a medium ring. Their flared trunks meet around a single round joint, with narrow openings between the trees.", ja: "中輪の内側を松の冠五つで満たします。裾の広がった幹を一つの丸い節のまわりに寄せ、木の間に細いすき間を残します。" },
  measured: "The labelled cell gives the five sectors, the relative width of the crowns and the single round centre. The built pine silhouette is reused and cut to equal sectors.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, second row, third column from the right: 中ワ五ッまつ", ja: "左頁、二段目、右から三列目「中ワ五ッまつ」" }, read: "2026-11-27", measured: true },
  build: chuwaItsutsuMatsuBuild,
});

export const hosowaMitsuMatsu = defineCrest({
  id: "hosowa-mitsu-matsu",
  name: { en: "Three pines in a fine ring", ja: "細輪三つ松" },
  reading: "ほそわみつまつ",
  romaji: "hosowa mitsu matsu",
  frame: "ring-thin",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["細ワ三ッ松"],
  construction: { en: "Three pine crowns turn inward inside a fine ring. The trunks face the ring and the broad crowns nearly meet at the centre.", ja: "細い輪の内側に、松の冠を三つ内向きに並べます。幹は輪へ向け、幅広い冠を中央で近づけます。" },
  measured: "The three inward crowns, their clearance and the fine ring are measured from the book cell. The built pine motif is reused at equal third turns.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, fourth row, fourth column from the right: 細ワ三ッ松", ja: "左頁、四段目、右から四列目「細ワ三ッ松」" }, read: "2026-11-27", measured: true },
  build: hosowaMitsuMatsuBuild,
});

export const mitsuWariKuroMatsu = defineCrest({
  id: "mitsu-wari-kuro-matsu",
  name: { en: "Three divided black pines", ja: "三つ割り黒松" },
  reading: "みつわりくろまつ",
  romaji: "mitsu wari kuro matsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリくろまつ"],
  construction: { en: "Three dense fans of straight pine needles cover the round field. Three small white joints stand at the base of each fan.", ja: "密に並ぶまっすぐな松葉の扇を三つ、丸い場に広げます。扇ごとの根元に白い小さな節を三つ残します。" },
  measured: "The labelled cell sets the crowded fan widths, the positions of their white joints and the three separate tips of the central opening. The fans repeat by exact third turns.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, third row, fourth column from the right: 三ッワリくろまつ", ja: "左頁、三段目、右から四列目「三ッワリくろまつ」" }, read: "2026-11-27", measured: true },
  build: mitsuWariKuroMatsuBuild,
});

export const mitsuKuromatsu = defineCrest({
  id: "mitsu-kuromatsu",
  name: { en: "Three black pines", ja: "三つ黒松" },
  reading: "みつくろまつ",
  romaji: "mitsu kuromatsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッくろ松"],
  construction: {
    en: "Three oval sprays turn about the centre. Thirty ruled needles leave each round hub, which has three small paper eyes.",
    ja: "三つの楕円形の松葉を中心のまわりに配します。小さな白い目を三つ残した丸い根元から、三十本の松葉を定規で伸ばします。",
  },
  measured: "The three hubs, oval spread of the needles and openings between the sprays were measured from the 1892 cell. The three sprays use exact turns of one layout.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, second row, fourth column from the right: 三ッくろ松", ja: "左頁、二段目、右から四列目「三ッくろ松」" }, read: "2026-11-27", measured: true },
  build: mitsuKuromatsuBuild,
});

export const sangaiMatsu = defineCrest({
  id: "sangai-matsu",
  name: { en: "Three-tiered pine", ja: "三階松" },
  reading: "さんがいまつ",
  romaji: "sangai matsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["三がいまつ"],
  note: {
    en: "The middle crown stands a little to the left of the other two, as the book prints it. Each crown's two sides are mirror images, and the three crowns share one twig end and one even fan of needles; the print's differ.",
    ja: "中段は、紋帳の図のとおり、上段と下段より少し左にあります。各段は左右対称で、枝の先と松葉の並びは三段とも同じ作りです。紋帳の図では少しずつちがいます。",
  },
  construction: {
    en: "Three crowns stand one over the other on one trunk, the widest at the foot and the middle one a little to the left. Each crown has an upright rib, a bowed branch and an even fan of needles that stop inside the crown, and its branch ends in a forked twig at either side. Each lower crown lies over the one above with a white line round it. Under the lower crown the trunk has a neck, a broad foot with two round arches cut into its base, and two bark marks a side.",
    ja: "一本の幹に三段の葉を重ねます。いちばん下の段がいちばん広く、中段は少し左にあります。どの段にも縦の芯、弧を描く枝、葉の縁まで届かない松葉があり、枝は左右とも二つに分かれた小枝で終わります。下の段は上の段の上に重なり、まわりに白い線を残します。下段の下の幹は、細い首から広い根元へ広がり、根元の下に丸い切り込みを二つ、左右に樹皮の筋を二本ずつ入れます。",
  },
  measured: "Read from the cell in its pixels (the cell is about 320 pixels tall). The crowns' ribs stand at 191, 166 and 192 across the cell (the lower one is set at 191, with the upper one) and their outlines run from 92 to 297, 46 to 297 and 72 to 322, so the middle crown is drawn 20 to the left of the other two, on its own upright axis. Tops at 10, 84 and 172 down the cell; branch roots at 54, 148 and 238. Each crown is drawn as one half and its mirror, from the mean of the print's left and right sides: the middle crown's left lobe hangs about 18 lower than its right one in the print. The twig ends reach 140, 156 and 150 from their crown's axis; the print's are forked unevenly and are drawn as one fork of two points. The print has seven to nine needles a side; they are drawn as seven, eight and eight, evenly fanned. The foot is 168 wide with two arches about 35 wide; the print's left arch is lower than its right. The small marks in the trunk between the crowns are drawn as one bark mark a side. Straight edges and the square ends of the white lines are turned to the nearest whole degree. The cell is in outline and is drawn here as solid black, with white lines 2.2 units wide for the ribs and branches and 2 units for the needles, the bark marks and the gaps between the crowns. The farthest points, the lower points of the lower crown's twig ends, are 190.5 pixels from the middle of the cell and are set at 95 of the page's 96.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, third row, second column from the right: 三がいまつ", ja: "左頁、三段目、右から二列目「三がいまつ」" }, read: "2026-12-21", measured: true },
  build: sangaiMatsuBuild,
});

export const maruNiSangaiMatsu = defineCrest({
  id: "maru-ni-sangai-matsu",
  name: { en: "Three-tiered pine in a circle", ja: "丸に三階松" },
  reading: "まるにさんがいまつ",
  romaji: "maru ni sangai matsu",
  frame: "ring-medium",
  motifs: [{ motif: "pine", count: 1, arrangement: "upright" }],
  families: [],
  construction: {
    en: "Three separately measured crowns open across one trunk, about 190, 216 and 230 pixels wide from top to bottom in the print. Each has a bowed branch, a short upright rib and a fan of needles that stops inside the crown. The top edge of each trunk interval follows the crown on a concentric arc 3.5 pixels inward. Where the middle bark curls print unevenly, we repeat the clearer curved cut on both sides. Two shallow arches notch the broad foot. We set the crowns on one axis, mirror the right half of each, and use white gaps of 4 or 4.5 pixels. The print's ring band is about one eighteenth of its 315-pixel diameter. The package's medium ring has a 16.8-unit band and a 3.5-unit clearance. The upper crown's outer shoulder is farthest from the centre at 130.054 pixels, scaled to 75.7 page units.",
    ja: "一本の幹に三段の葉が広がります。段ごとに別に測り、紋帳では上から幅約190、216、230ピクセルです。どの段にも弧を描く枝、短い縦の芯、その両側に葉の縁まで届かない松葉があります。各段の下にのぞく幹の上端は、上の段の下端と同心の弧で3.5ピクセル内側に置きます。中段の下の樹皮の巻きは、紋帳では左右で刷りがそろわないので、はっきりしている側の曲線を左右に使いました。幅広い根元には浅い弧を二つ切り込みます。三段を同じ軸にそろえ、各段は右半分を左右対称に写し、白い幅は4か4.5ピクセルにそろえました。紋帳の輪は直径約315ピクセルで、太さはその約18分の1です。ここでは太さ16.8の標準の中輪を使い、内側に3.5の白を空けます。最も外に出る上段の肩は中心から130.054ピクセルで、作図では75.7に合わせました。",
  },
  note: {
    en: "The ring is thicker than in the print.",
    ja: "紋帳より太い輪です。",
  },
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "left page, fourth row, second column from the right: 丸に三がい松", ja: "左頁、四段目、右から二列目「丸に三がい松」" }, read: "2026-12-08", measured: true },
  build: maruNiSangaiMatsuBuild,
});

export const korinSangaiMatsu = defineCrest({
  id: "korin-sangai-matsu",
  name: { en: "Kōrin three-tiered pine", ja: "光琳三階松" },
  reading: "こうりんさんがいまつ",
  romaji: "kōrin sangai matsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["光琳三がい松"],
  construction: {
    en: "Three soft, rounded crowns are stacked a little out of line, each lying over the one below, with a short piece of branch showing under each. The small needle marks inside the crowns are left white. The broad trunk below widens to its foot, with bark curls near its top and two arched roots at its foot. The outlines keep the cell's curves, and every printed line and mark is left white.",
    ja: "丸みのあるやわらかな葉の段を三つ、少しずつずらして重ねます。どの段も下の段の上に重なり、段の下には枝が少しのぞきます。段の中の小さな松葉のしるしは白く残します。下の太い幹は根元へ向かって広がり、上のほうに樹皮の巻き、根元に弓形の根が二つあります。輪郭は紋帳の曲線のままで、紋帳の線としるしはすべて白く残します。",
  },
  note: {
    en: "The print's trunk runs into the edge of its cell, so the foot here ends in a straight line at that edge.",
    ja: "紋帳では幹がます目のふちに届いているので、根元はそのふちでまっすぐに終わります。",
  },
  measured: "Vectorised from a crop whose corner is at (3490, 585) of the full-size frame, at 0.57 units to the pixel with the crop's pixel (202, 180) at the centre. Each part between the printed lines is one shape, 0.8 pixels larger all round, so a printed line stays as a white line about 2 units wide. Printed marks of 14 pixels or more inside a part are left white, and smaller specks are left out. Nothing is mirrored or repeated: the three crowns are different drawings in the print.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "right page, second row, first column from the right: 光琳三がい松", ja: "右頁、二段目、右から一列目「光琳三がい松」" }, read: "2026-12-21", vectorised: true },
  build: korinSangaiMatsuBuild,
});
