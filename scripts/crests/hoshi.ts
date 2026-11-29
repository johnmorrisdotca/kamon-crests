import { chuwaNiItsutsuBoshiBuild, chuwaNiMitsuBoshiIchiBuild, inyoNanatsuBoshiBuild, mitsuBoshiKuzushiBuild } from "./drawn/hoshi.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const mitsuBoshiKuzushi = defineCrest({
  id: "mitsu-boshi-kuzushi",
  name: { en: "Stylized three stars", ja: "三つ星崩し" },
  reading: "みつぼしくずし",
  romaji: "mitsuboshi kuzushi",
  frame: "none",
  motifs: [{ motif: "star", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッほしくづし"],
  source: cell(10, "right page, row 1, second column from the right: 三ッほしくづし", "右頁、一段目、右から二列目「三ッほしくづし」"),
  measured: "Three gently bowed seams run from a shared point to the rim of the printed circle. They meet the rim at approximately equal intervals and divide the field into three filled sectors.",
  construction: {
    en: "Strike a circle. Leave three equal curved white seams running from the centre to the edge.",
    ja: "円を打ち、中央から外縁まで同じ曲がり方の白いすき間を三本残します。",
  },
  build: mitsuBoshiKuzushiBuild,
});

export const chuwaNiItsutsuBoshi = defineCrest({
  id: "chuwa-ni-itsutsu-boshi",
  name: { en: "Five stars in a medium ring", ja: "中輪に五つ星" },
  reading: "ちゅうわにいつつぼし",
  romaji: "chūwa ni itsutsuboshi",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["中ワニ五ッ星", "中五つ星"],
  source: cell(10, "right page, row 2, second column from the right: 中ワニ五ッ星", "右頁、二段目、右から二列目「中ワニ五ッ星」"),
  measured: "Measured from the book's cell, in its pixels: the ring's outer line reaches 161.8 from the middle at its outer edge, and the ring is 16.9 across from that edge to the middle of its inner line (0.104 of the outer radius, thinner than the package's 0.175). Five discs of 44.8 to 45.5 outer radius make a cross: the four outer centres stand 84.6 to 92.0 (mean 89.3) from the middle one, so each disc touches the centre disc, and the cross reaches 134 from its middle, 10.6 short of the middle of the ring's inner line. The print sets the cross about 9 pixels right of and below the ring's middle; the drawing centres it. The drawing takes the ring 10 wide on the 96 of the layout circle and the discs 26.4 across the radius, touching, with the cross reaching 80.",
  construction: {
    en: "Strike a ring about a nineteenth of the diameter thick. Set four discs around the central disc on the upright and level axes, each touching it, and keep a white space between the cross and the ring.",
    ja: "直径の約19分の1の太さの輪を打ち、中央の円の上下左右に同じ大きさの円を、中央の円に接するように置きます。円の組と輪の間は白く空けます。",
  },
  build: chuwaNiItsutsuBoshiBuild,
});

export const inyoNanatsuBoshi = defineCrest({
  id: "inyo-nanatsu-boshi",
  name: { en: "Seven overlapping outlined stars", ja: "陰陽七つ星" },
  reading: "いんようななつぼし",
  romaji: "inyō nanatsuboshi",
  frame: "none",
  motifs: [{ motif: "star", count: 7, arrangement: "ring" }],
  families: [],
  aliases: ["いんよう七ッほし"],
  source: cell(10, "right page, row 4, second column from the right: いんよう七ッほし", "右頁、四段目、右から二列目「いんよう七ッほし」"),
  measured: "Six overlapping circular outlines surround a seventh outline. Their centres sit on the middle circle and each of the six outlines crosses the centre of the crest.",
  construction: {
    en: "Strike the middle circle and step the compass around it for the six outer centres. Draw the seven equal outlines at thread weight.",
    ja: "中央の円を打ち、その円周をコンパスで六等分して外側の中心を取ります。七つの円を細い線で描きます。",
  },
  build: inyoNanatsuBoshiBuild,
});

export const chuwaNiMitsuBoshiNiIchiNoJi = defineCrest({
  id: "chuwa-ni-mitsu-boshi-ni-ichi-no-ji",
  name: { en: "Three stars and a brushed one in a medium ring", ja: "中輪に三つ星に一の字" },
  reading: "ちゅうわにみつぼしにいちのじ",
  romaji: "chūwa ni mitsuboshi ni ichi no ji",
  frame: "ring-medium",
  motifs: [{ motif: "star", count: 3, arrangement: "triangle" }, { motif: "bar", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワニ三ッほし一", "丸に三つ星に一の字", "丸に渡辺星"],
  source: cell(9, "left page, first row, fourth column from the right: 中ワニ三ッほし一", "左頁、一段目、右から四列目「中ワニ三ッほし一」"),
  measured: "Three discs about 74 pixels across sit inside a ring about 306 pixels across. Below them the brushed 一 is about 213 pixels wide, with a shallow curved upper edge and rounded ends of different shapes. The drawing uses the standard medium ring, centres the upper disc and keeps the rounded rather than squared stroke from the book.",
  construction: {
    en: "Strike a medium ring around three equal discs, one above two. Set a broad brushed stroke underneath, with a shallow curved top and rounded ends.",
    ja: "中輪の中に同じ大きさの円を上に一つ、下に二つ並べます。その下に、上辺が浅く曲がって両端が丸い、筆書きの一の字を置きます。",
  },
  build: chuwaNiMitsuBoshiIchiBuild,
});
