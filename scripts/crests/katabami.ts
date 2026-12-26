import { futowaNiTsuruKatabamiBuild, hanareKenKatabamiBuild, sakaiKatabamiBuild, mitsuWariKatabamiBuild, tsuruKatabamiBuild } from "./drawn/katabami.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { defineCrest, fam } from "./util.ts";
import { inomeKatabamiBuild } from "./drawn/inome-katabami.ts";
import { chukageKatabamiBuild } from "./drawn/chukage-katabami.ts";
import { yotsuKatabamiBuild } from "./drawn/yotsu-katabami.ts";
import { mitsuKenKatabamiBuild } from "./drawn/mitsu-ken-katabami.ts";
import { kenTsuruKatabamiBuild } from "./drawn/ken-tsuru-katabami.ts";
import { kasaneKenKatabamiBuild } from "./drawn/kasane-ken-katabami.ts";
import { futokageKatabamiBuild } from "./drawn/futokage-katabami.ts";
import { rokkakuKumichigaiKatabamiBuild } from "./drawn/rokkaku-kumichigai-katabami.ts";
import { kenKawariKatabamiBuild } from "./drawn/ken-kawari-katabami.ts";

export const maruNiJakushuKatabami = defineCrest({
  id: "maru-ni-jakushu-katabami",
  name: { en: "Wakasa wood sorrel in a circle", ja: "丸に若州片喰" },
  reading: "まるにじゃくしゅうかたばみ",
  romaji: "maru ni jakushū katabami",
  frame: "ring-medium",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に若州かたばみ"],
  construction: {
    en: "The 299-pixel cell has a band about 19–20 pixels wide; on the 192-unit circle it is 12.5 units. The averaged blade tips reach 81 units, their shoulders stand 22 units from the axis, and the leaf lobes use 23-unit circles at (±19, 50); a 13-unit heart and about 2 units of white separate the parts.",
    ja: "紋帳の輪は直径約299画素、幅19〜20画素なので、直径192単位に対して幅12.5単位にします。剣先は中心から81単位、肩は軸から22単位とし、葉は（±19、50）を中心とする半径23単位の円で作り、半径13単位の芯と約2単位の白ですき間をそろえます。",
  },
  measured: "From the frame 15 cell: ring and heart widths, blade tips and shoulders, the curves of the leaf lobes and the small pentagonal openings. The leaves and blades repeat at exact third turns.",
  note: { en: "Three broad blades alternate with three heart-shaped leaves. The turns are equal and the ring keeps the print’s width.", ja: "幅広い剣とハート形の葉を三つずつ交互に並べます。間隔をそろえ、輪は紋帳の太さを保ちます。" },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, third row, fourth column from the right", ja: "左頁、三段目、右から四列目" }, read: "2026-12-09", measured: true },
  build: hanareKenKatabamiBuild,
});

export const tsuruKatabami = defineCrest({
  id: "tsuru-katabami",
  name: { en: "Vine wood sorrel", ja: "蔓片喰" },
  reading: "つるかたばみ",
  romaji: "tsuru katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["蔓片ばみ", "つる片喰"],
  construction: {
    en: "The cell gives the outer joints about 100 pixels from the centre, the deepest curls about 140 pixels up their axes, and a heart about 22 pixels in radius. At 0.62 units per pixel, the six lobes form three equal mirror pairs and a 4-pixel white cut parts them from the round heart.",
    ja: "紋帳の図では外側のつなぎ目まで約100画素、巻きの先まで軸に沿って約140画素、丸い芯の半径は約22画素です。1画素を0.62単位とし、左右対称の巻きを三組等間隔に置いて、芯との間を4画素分白く抜きます。",
  },
  measured: "Frame 16 gives the paired curl lips, joins to the next leaf, hollow bays and pointed tabs. One pair averages the unequal left and right curls and turns by thirds.",
  note: { en: "Three pairs of curled lobes meet at pointed joints. The spaces between the curled ends stay open.", ja: "先の巻いた葉を三組、外のとがった所でつなぎます。巻きの間は白くあけます。" },
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, first row, first column from the right, 蔓片ばみ", ja: "右頁、一段目、右から一列目、蔓片ばみ" }, read: "2026-12-09", measured: true },
  build: tsuruKatabamiBuild,
});

export const futowaNiTsuruKatabami = defineCrest({
  id: "futowa-ni-tsuru-katabami",
  name: { en: "Vine wood sorrel in a thick ring", ja: "太輪に蔓片喰" },
  reading: "ふとわにつるかたばみ",
  romaji: "futowa ni tsuru katabami",
  frame: "ring-thick",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["太輪に蔓片ばみ", "太ワニはるかたばみ"],
  construction: {
    en: "The print’s ring is about 295 pixels across with a 48-pixel band, giving a 31-unit band at a diameter of 192. The 14-pixel heart uses the ring’s scale of 0.65 units per pixel and shares its centre; the curls use 0.69 to match the printed reach and are turned in three mirror pairs.",
    ja: "紋帳の輪は直径約295画素、幅約48画素なので、直径192単位に対して幅31単位にします。半径14画素の芯は輪と同じ中心に置き、1画素を0.65単位とし、巻きは図の広がりに合わせて0.69単位とし、左右対称の三組を等間隔に並べます。",
  },
  measured: "From frame 15: the two distinct ring edges, lengths and widths of the six curling bands, small pointed tabs and central disc. The uncertain caption is indexed under the visible form.",
  note: { en: "Six narrow curls sit inside the print’s heavy ring. The curls mirror in three pairs with white between them.", ja: "紋帳の太い輪の内に細い巻きを六つ置きます。左右対称の巻きを三組作り、間を白くあけます。" },
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "left page, fourth row, fourth column from the right", ja: "左頁、四段目、右から四列目" }, read: "2026-12-09", measured: true },
  build: futowaNiTsuruKatabamiBuild,
});

export const sakaiKatabami = defineCrest({
  id: "sakai-katabami",
  name: { en: "Sakai wood sorrel", ja: "酒井片喰" },
  reading: "さかいかたばみ",
  romaji: "Sakai katabami",
  frame: "ring-medium",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [fam("Sakai", "酒井", "さかい")],
  familySources: [
    { en: "Sakai (Shōnai domain’s Sakai house) — Sakai clan reference, Shōnai wood sorrel",
      ja: "酒井（庄内藩主の酒井家） — 「酒井氏」の項、庄内片喰", url: "https://de.wikipedia.org/wiki/Sakai_%28Klan%29" },
  ],
  aliases: ["酒井かたばみ"],
  construction: { en: "Three broad heart-shaped leaves reach close to the inner edge of the ring. A pointed white stamen sits under each leaf’s notch.", ja: "幅広いハート形の葉を輪の内側の近くに三枚並べ、各葉の切れ込みの下に先のとがった白いしべを置きます。" },
  measured: "The three broad leaf outlines and pointed rays share one set of angles. The round band has an even width.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, third row, first column from the right: 酒井かたばみ", ja: "右頁、三段目、右から一列目「酒井かたばみ」" }, read: "2026-11-26", measured: true },
  build(c) {
    sakaiKatabamiBuild(c, c.ring("ring-medium"));
  },
});

export const mitsuWariKatabami = defineCrest({
  id: "mitsu-wari-katabami",
  name: { en: "Three split wood-sorrel leaves", ja: "三つ割り片喰" },
  reading: "みつわりかたばみ",
  romaji: "mitsu wari katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリかたばみ"],
  construction: { en: "Three heart-shaped leaves turn inward from round hearts along the enclosing circle. Cut-off petals show to either side of each leaf.", ja: "外周に沿う丸い中心から、ハート形の葉を三枚内側に向けます。各葉の両側に、円で切った花びらを見せます。" },
  measured: "The three hearts and the clipped side leaves repeat by thirds around the same circle.",
  source: { ...SHINSEN_MONCHO, frame: 16, place: { en: "right page, second row, first column from the right: 三ッワリかたばみ", ja: "右頁、二段目、右から一列目「三ッワリかたばみ」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuWariKatabamiBuild(c);
  },
});

export const inomeKatabami = defineCrest({
  id: "inome-katabami",
  name: { en: "Heart-eye wood sorrel", ja: "猪の目片喰" },
  reading: "いのめかたばみ",
  romaji: "inome katabami",
  frame: "ring-medium",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 17, place: { en: "right page, second row, fifth column from the right: いの目片ばミ", ja: "右頁、二段目、右から五列目「いの目片ばミ」" }, read: "2026-12-26", measured: true },
  measured: "The printed ring has radii about 152 and 133 pixels. The leaves touch its inner line in places. The standard ring and gap give a reach of 75.7 units. The lobes and tangents are those of 片ばミ (1892, frame 15). The three cuts reach about 74 pixels from the heart and are 16 to 20 wide. They share a round end 12 units across at a reach of 49 on the leaf grid. The higher centre is centred and the leaves turn by 120 degrees.",
  construction: {
    en: "Three heart-shaped leaves almost meet along their sides inside a ring. A white drop runs from the round centre into each leaf, widening to a rounded end.",
    ja: "輪の中で三枚のハート形の葉が脇を寄せ合います。丸い芯から各葉に白いしずくを伸ばし、先を幅広く丸めます。",
  },
  build: inomeKatabamiBuild,
});

export const chukageKatabami = defineCrest({
  id: "chukage-katabami",
  name: { en: "Medium-shade wood sorrel", ja: "中陰片喰" },
  reading: "ちゅうかげかたばみ",
  romaji: "chū kage katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 17, place: { en: "left page, first row, second column from the right: 中かげのかたばミ", ja: "左頁、一段目、右から二列目「中かげのかたばミ」" }, read: "2026-12-26", measured: true },
  measured: "The six outer curves and the six inner ones read as two sets of equal lobes. On a 96-unit radius the band measures about 16, the inner lobes about 25 in radius and the white centre 12. The three pairs turn by 120 degrees. The inner sides curve into the centre and the three pointed sepals share one length of 37 from the centre.",
  construction: {
    en: "A broad black band surrounds three white heart-shaped leaves. A pointed black sepal rises into each leaf from a small white circle.",
    ja: "太い黒い縁が三枚の白いハート形の葉を囲みます。小さな白い円から各葉に先のとがった黒いがくを伸ばします。",
  },
  build: chukageKatabamiBuild,
});

export const yotsuKatabami = defineCrest({
  id: "yotsu-katabami",
  name: { en: "Four-leaf wood sorrel", ja: "四つ片喰" },
  reading: "よつかたばみ",
  romaji: "yotsu katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 4, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 17, place: { en: "left page, first row, third column from the right: 四ツかたばミ", ja: "左頁、一段目、右から三列目「四ツかたばミ」" }, read: "2026-12-26", measured: true },
  measured: "The four leaves are set at quarter turns, with the two lobes of each equal. On the leaf grid the lobes average 32 in radius at (±25, 62), and the centre is 14 in radius. The four slit-shaped openings run to 40 from the centre. The cuts straighten the uneven printed sides.",
  construction: {
    en: "Four heart-shaped leaves surround a round centre. Each has a pointed white sepal. A narrow opening lies between each pair of leaves.",
    ja: "丸い芯を四枚のハート形の葉が囲みます。各葉には先のとがった白いがくが一つあり、隣り合う葉の間には細い空きがあります。",
  },
  build: yotsuKatabamiBuild,
});

export const mitsuKenKatabami = defineCrest({
  id: "mitsu-ken-katabami",
  name: { en: "Three-part wood sorrel with swords", ja: "三つ剣片喰" },
  reading: "みつけんかたばみ",
  romaji: "mitsu ken katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 17, place: { en: "left page, first row, fourth column from the right: 三ツ剣〔?〕かたばミ", ja: "左頁、一段目、右から四列目「三ツ剣〔?〕かたばミ」" }, read: "2026-12-26", measured: true },
  measured: "The outer circle is 96 in radius. Each leaf has two lobes of radius 28.5 and a round base of radius 20. The sword shoulders stop 2 units from the lobes. The three bases and the three sword points meet the printed rim. The drawing gives them a narrow white separation and a fine enclosing line. The three leaves and the three blades turn in equal thirds. The small central opening is left white. The mark below 剣 is unclear.",
  construction: {
    en: "Three heart-shaped leaves face inward from the rim. A half-circle and a white sepal sit at the base of each. Three swords point out between them.",
    ja: "輪の縁から三枚のハート形の葉を内側に向けます。各葉の根元に半円と白いがくを置き、葉の間から三本の剣先を外側に向けます。",
  },
  build: mitsuKenKatabamiBuild,
});

export const kenTsuruKatabami = defineCrest({
  id: "ken-tsuru-katabami",
  name: { en: "Vine wood sorrel with swords", ja: "剣蔓片喰" },
  reading: "けんつるかたばみ",
  romaji: "ken tsuru katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 17, place: { en: "left page, second row, first column from the right: けんツてふ", ja: "左頁、二段目、右から一列目「けんツてふ」" }, read: "2026-12-26", measured: true },
  measured: "The six inward rolls read as three matched pairs. On the drawing grid the disc has radius 15 and the leaves and swords all stop at radius 17, leaving a white band 2 units wide. The printed curls reach 80 to 86 from the centre and the swords about 84. The two sides share the same arcs and the three places are 120 degrees apart. The name follows the visible curled leaves and swords. The printed kana after けん are uncertain.",
  construction: {
    en: "Three leaves alternate with three broad swords around a disc. A pair of white curls runs up the sides of each leaf and a pointed sepal lies between them.",
    ja: "丸い芯のまわりに三枚の葉と幅広い剣を三本交互に置きます。各葉の両脇に白い巻きを一つずつ伸ばし、間に先のとがったがくを置きます。",
  },
  build: kenTsuruKatabamiBuild,
});

export const kasaneKenKatabami = defineCrest({
  id: "kasane-ken-katabami",
  name: { en: "Layered sword wood sorrel", ja: "重ね剣片喰" },
  reading: "かさねけんかたばみ",
  romaji: "kasane ken katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 17, place: { en: "left page, second row, second column from the right: かさねツてふ", ja: "左頁、二段目、右から二列目「かさねツてふ」" }, read: "2026-12-26", measured: true },
  measured: "The printed border is continuous. The outer sword slopes meet the leaf arcs directly. Three openings for the leaves and three for the blades alternate in equal thirds. On a 96-unit reach the sword tips inside the band reach 79 and the centre is 14 in radius. The two lobes in a leaf mirror one another. The caption is uncertain and the name describes the pattern.",
  construction: {
    en: "A broad border runs around three heart-shaped leaves and three swords. Each leaf has a dark pointed sepal. The round centre, the leaves and the blades are white.",
    ja: "太い縁が三枚のハート形の葉と三本の剣を囲みます。各葉に黒いがくを一つ置き、丸い芯、葉、剣を白く抜きます。",
  },
  build: kasaneKenKatabamiBuild,
});

export const futokageKatabami = defineCrest({
  id: "futokage-katabami",
  name: { en: "Broad-shade wood sorrel", ja: "太陰片喰" },
  reading: "ふとかげかたばみ",
  romaji: "futo kage katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 17, place: { en: "left page, second row, third column from the right: ふとかげかたばミ", ja: "左頁、二段目、右から三列目「ふとかげかたばミ」" }, read: "2026-12-26", measured: true },
  measured: "The outer six lobes are equal circles of radius 38 set 60 degrees apart. The inner sorrel spans less than half the diameter and has a white heart of radius 14. Its six smaller lobes, radius 14, and three short sepals are made equal at thirds. The dark marks in the little leaves are read as the three sepals.",
  construction: {
    en: "A small white sorrel sits inside a much larger one. Three pointed black sepals rise from a white circle into the three white leaves.",
    ja: "大きな片喰の中に小さな白い片喰を置きます。白い円から三枚の白い葉に先のとがった黒いがくを一つずつ伸ばします。",
  },
  build: futokageKatabamiBuild,
});

export const rokkakuKumichigaiKatabami = defineCrest({
  id: "rokkaku-kumichigai-katabami",
  name: { en: "Hexagonal interlocked wood sorrel", ja: "六角組み違い片喰" },
  reading: "ろっかくくみちがいかたばみ",
  romaji: "rokkaku kumichigai katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "right page, first row, first column from the right: 六角組違片喰", ja: "右頁、一段目、右から一列目「六角組違片喰」" }, read: "2026-12-26", measured: true },
  measured: "The three unequal heads are read as the same asymmetric leaf, turned in thirds. Each has one small opening beside the slanted sepal. The outer hexagon has a radius of 96 and the bases are cut from circles of radius 23. The print meets the hexagon. A fine rim and a narrow white gap keep the edges distinct.",
  construction: {
    en: "A round base sits in every other corner of the hexagon. Three leaves turn inwards from those bases, each with a white sepal on one side and a narrow opening on the other.",
    ja: "六角形の角に一つおきに丸い根元を置きます。そこから三枚の葉を内側に向け、各葉の片側に白いがく、反対側に細い空きを入れます。",
  },
  build: rokkakuKumichigaiKatabamiBuild,
});

export const kenKawariKatabami = defineCrest({
  id: "ken-kawari-katabami",
  name: { en: "Wood sorrel with fan-shaped swords", ja: "剣変り片喰" },
  reading: "けんかわりかたばみ",
  romaji: "ken kawari katabami",
  frame: "none",
  motifs: [{ motif: "wood-sorrel", count: 3, arrangement: "radial" }, { motif: "sword", count: 3, arrangement: "radial" }],
  families: [],
  aliases: [],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "right page, second row, first column from the right: けんかハりかたばミ", ja: "右頁、二段目、右から一列目「けんかハりかたばミ」" }, read: "2026-12-26", measured: true },
  measured: "The single outer line is read as a fine rim of radius 96. The leaves reach about 87 and the three broad blades about 84. The disc is 14 in radius. The blades have three lobes at the wide end and narrow towards the centre. These and the leaves repeat by thirds and their two sides are matched.",
  construction: {
    en: "Three heart-shaped leaves and three fan-shaped blades alternate round a disc. Each blade has a rounded middle and two outer tips. A fine circle surrounds the design.",
    ja: "丸い芯を囲んで、ハート形の葉と扇形の剣を三つずつ交互に並べます。剣の先は中央が丸く、両脇に角があります。全体を細い円で囲みます。",
  },
  build: kenKawariKatabamiBuild,
});
