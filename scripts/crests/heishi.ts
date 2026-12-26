import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { futowaNiHeishiBuild } from "./drawn/futowa-ni-heishi.ts";
import { hitotsuHeishiBuild } from "./drawn/hitotsu-heishi.ts";
import { futatsuHeishiBuild, maruNiHeishiBuild, mitsuHeishiBuild, sumikiriKakuNiFutatsuHeishiBuild } from "./drawn/heishi.ts";
import { defineCrest } from "./util.ts";

export const futatsuHeishi = defineCrest({
  id: "futatsu-heishi",
  name: { en: "Two sake flasks", ja: "二つ瓶子" },
  reading: "ふたつへいし",
  romaji: "futatsu heishi",
  frame: "none",
  motifs: [{ motif: "sake-flask", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["二ッ瓶子"],
  construction: {
    en: "Two covered offering flasks stand side by side. Their round shoulders narrow to flat bases and the tied cords hang down at both sides.",
    ja: "布をかぶせた瓶子を二つ並べます。丸い肩から平らな底へ向かって細くし、結んだ紐を両脇に垂らします。",
  },
  measured: "The printed pair has nearly level rims and bases. The cord ornaments are close together at the middle. The slight differences between the flasks have been balanced.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, third row, third column from the right: 二ッ瓶子", ja: "左頁、三段目、右から三列目「二ッ瓶子」" }, read: "2026-11-26", measured: true },
  build: futatsuHeishiBuild,
});

export const sumikiriKakuNiFutatsuHeishi = defineCrest({
  id: "sumikiri-kaku-ni-futatsu-heishi",
  name: { en: "Two sake flasks in a cut-corner square", ja: "隅切り角に二つ瓶子" },
  reading: "すみきりかくにふたつへいし",
  romaji: "sumikiri kaku ni futatsu heishi",
  frame: "none",
  motifs: [{ motif: "sake-flask", count: 2, arrangement: "rows" }, { motif: "cut-corner-square", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["すみ切角ニ二ッへいし"],
  construction: { en: "A pair of upright tied flasks stands inside an eight-sided frame with cut corners.", ja: "結び紐を垂らした瓶子を二つ立て、四隅を切った八辺の枠で囲みます。" },
  measured: "The original frame’s inner width is slightly more than seven tenths of its outer width.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, second row, third column from the right: すみ切角ニ二ッへいし", ja: "左頁、二段目、右から三列目「すみ切角ニ二ッへいし」" }, read: "2026-11-26", measured: true },
  build(c) {
    sumikiriKakuNiFutatsuHeishiBuild(c);
  },
});

export const maruNiHeishi = defineCrest({
  id: "maru-ni-heishi",
  name: { en: "Sake flask in a circle", ja: "丸に瓶子" },
  reading: "まるにへいし",
  romaji: "maru ni heishi",
  frame: "ring-medium",
  motifs: [{ motif: "sake-flask", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に瓶子"],
  construction: {
    en: "One sake flask, its cap of folded silk tied with a cord that hangs to a tassel on either side, stands in a ring.",
    ja: "絹の口覆いを紐で結び、両側に房を垂らした瓶子を一つ、輪の中に立てます。",
  },
  measured: "The book's crest, in its pixels from the ring's centre: the ring from 125 to 147.5, drawn at that width (0.15 of its radius); the flask 11.5 left of the centre, its pouch 85 across the foot 117.5 down, 112 across at 27.5 down and 80 under the tie 40 up; the tie 12 deep; the cap in three lobes up to about 120 and 85 to either side (the book's left lobe reaches the ring; ours stops short of it), a curl in each side lobe; the cords hanging outside the pouch to tassels 80 out. This flask is broader than the two flasks' flask, as printed, so it is drawn on its own.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, first row, third column from the right: 丸に瓶子", ja: "左頁、一段目、右から三列目「丸に瓶子」" }, read: "2026-11-28", measured: true },
  build: maruNiHeishiBuild,
});

export const mitsuHeishi = defineCrest({
  id: "mitsu-heishi",
  name: { en: "Three sake flasks", ja: "三つ瓶子" },
  reading: "みつへいし",
  romaji: "mitsu heishi",
  frame: "none",
  motifs: [{ motif: "sake-flask", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三ッ瓶子"],
  construction: {
    en: "Three broad sake flasks stand one above two, the upper one in front, the lower ones' caps beside its pouch.",
    ja: "幅の広い瓶子を三つ、一つを上に二つを下に置きます。上の瓶子が手前で、下の二つの口覆いがその胴の脇に来ます。",
  },
  measured: "The book's flasks, in its pixels from the middle: each 162.5 high and 132.5 across the cap, the ringed flask at 0.678; the upper one's origin 66 up, the lower ones' 92.5 to either side and 66.5 down (the book's upper flask stands 9.5 left of the middle; here it is centred).",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, first row, fourth column from the right: 三ッ瓶子", ja: "左頁、一段目、右から四列目「三ッ瓶子」" }, read: "2026-11-28", measured: true },
  build: mitsuHeishiBuild,
});

export const futowaNiHeishi = defineCrest({
  id: "futowa-ni-heishi",
  name: { en: "Sake flask in a thick ring", ja: "太輪に瓶子" },
  reading: "ふとわにへいし",
  romaji: "futowa ni heishi",
  frame: "ring-thick",
  motifs: [{ motif: "sake-flask", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["大わニへいし"],
  source: { ...MEIJI_MONCHO, frame: 11, place: { en: "left page, first row, third column from the right: 大わニへいし", ja: "左頁、一段目、右から三列目「大わニへいし」" }, read: "2026-12-26", measured: true },
  measured: "In print pixels: the ring is 147 across the radius to its outer line and 92 to its inner one, drawn at that width; the bottle is 45 across at the waist, 78 at the foot and 160 high with its cap. The two sides differ, most in the cord ends: the left one meets the ring 23 degrees above the level line and the right one 55. Both are equal here, each the mean of the two. The printed cord ends touch the ring, ours stop a white line short of it. The two black marks on the middle line, a dot on the paper and a short drop under it, are white. A hooked stroke beside the left flap and the specks round it are left out.",
  construction: {
    en: "A very broad ring with a small gourd-shaped sake bottle inside. Folded paper covers the mouth of the bottle: a round top above, a flap spread to each side and a tongue with a white dot hanging in the middle. A band ties the paper, and its cord makes a loop on each side with a short end that runs out to the ring.",
    ja: "とても太い輪の中に、くびれのある小さな瓶子を立てます。口には折った紙をかぶせます。上は丸く、左右に一枚ずつ広がり、真ん中には白い点のある舌の形が垂れます。紙は帯で結び、左右に紐の輪を一つずつ作って、短い端を太い輪のほうへ伸ばします。",
  },
  build: futowaNiHeishiBuild,
});

export const hitotsuHeishi = defineCrest({
  id: "hitotsu-heishi",
  name: { en: "One sake flask", ja: "一つ瓶子" },
  reading: "ひとつへいし",
  romaji: "hitotsu heishi",
  frame: "none",
  motifs: [{ motif: "sake-flask", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ツへいし"],
  source: { ...MEIJI_MONCHO, frame: 11, place: { en: "left page, second row, second column from the right: 一ツへいし", ja: "左頁、二段目、右から二列目「一ツへいし」" }, read: "2026-12-26", measured: true },
  measured: "In units of 2 print pixels: the bottle is 75 across, the cap 124, and the whole 165 high. Each half is the mean of the two printed ones. In print the left tassel is turned and touches the bottle and the right one hangs clear; ours both hang clear, like the right one. The line down the middle and the two beside it stop short of the tie. The cap, cords and bottle are ink and the printed lines are white.",
  construction: {
    en: "One tall sake bottle with a round shoulder and a narrower foot, three white lines down its side. A cap of folded cloth spreads over the mouth in three lobes, each with a white line. A double band ties it, and on each side the cord loops up behind the cap and hangs down to a tassel.",
    ja: "肩が丸く、足もとの細い瓶子を一つ立てます。胴には白い筋を三本入れます。口には布をかぶせ、上と左右の三つに広げて、それぞれに白い筋を入れます。布は二重の帯で結び、左右の紐は布の後ろで輪になって、その先に房を下げます。",
  },
  build: hitotsuHeishiBuild,
});
