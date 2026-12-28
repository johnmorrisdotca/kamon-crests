import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { maruNiMitsuRyugoBuild } from "./drawn/maru-ni-mitsu-ryugo.ts";
import * as drawn from "./drawn/spool-toy.ts";
import { defineCrest } from "./util.ts";

export const ryugo = defineCrest({
  id: "ryugo",
  name: { en: "String-spun spool", ja: "輪鼓" },
  reading: "りゅうご",
  romaji: "ryūgo",
  frame: "none",
  motifs: [{ motif: "spool-toy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["りんこ", "りんご"],
  construction: {
    en: "Two wide, straight-sided ends taper to a short joined waist. The two end lines are horizontal and equal.",
    ja: "両端の幅広い直線形を、中央の短いくびれへ向けて狭めます。上下の端は水平で同じ幅にします。",
  },
  measured: "The two broad horizontal ends and the short waist follow the measured proportions of the print. The drawing balances the two sides and fills the outline in solid ink.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, fourth row, second column from the right: りんこ", ja: "左頁、四段目、右から二列目「りんこ」" }, read: "2026-11-26", measured: true },
  build: drawn.ryugoBuild,
});

export const maruNiRyugo = defineCrest({
  id: "maru-ni-ryugo",
  name: { en: "String-spun spool in a circle", ja: "丸に輪鼓" },
  reading: "まるにりゅうご",
  romaji: "maru ni ryūgo",
  frame: "ring-thin",
  motifs: [{ motif: "spool-toy", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニりんこ"],
  construction: {
    en: "The straight-sided spool stands upright inside a thin ring.",
    ja: "直線で描いた輪鼓を立て、細輪に収めます。",
  },
  measured: "Reuses the plain spool's straight sides, equal ends and short waist. The corners of its crown and foot stand slightly farther from the ring than the print.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, first row, third column from the right: 丸ニりんこ", ja: "左頁、一段目、右から三列目「丸ニりんこ」" }, read: "2026-11-26", measured: true },
  build: drawn.maruNiRyugoBuild,
});

export const mitsuRyugo = defineCrest({
  id: "mitsu-ryugo",
  name: { en: "Three string-spun spools", ja: "三つ輪鼓" },
  reading: "みつりゅうご",
  romaji: "mitsu ryūgo",
  frame: "none",
  motifs: [{ motif: "spool-toy", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッりんこ"],
  construction: {
    en: "Six points alternate around the rim. Three bars cross the inward corners, with narrow white lines alongside them.",
    ja: "六つの先を外側に交互に配します。内側の角に三本の棒を渡し、脇に細い白い筋を入れます。",
  },
  measured: "The six outer tips, inner gaps and three crossing bars follow the printed construction. Three exact turns regularise the spacing, and the black ink makes the middle read more strongly.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, first row, fourth column from the right: 三ッりんこ", ja: "左頁、一段目、右から四列目「三ッりんこ」" }, read: "2026-11-26", measured: true },
  build: drawn.mitsuRyugoBuild,
});

export const futatsuRyugo = defineCrest({
  id: "futatsu-ryugo",
  name: { en: "Two string-spun spools", ja: "二つ輪鼓" },
  reading: "ふたつりゅうご",
  romaji: "futatsu ryūgo",
  frame: "none",
  motifs: [{ motif: "spool-toy", count: 2, arrangement: "rows" }],
  families: [],
  aliases: ["二ッりんこ", "二つ輪鼓"],
  construction: {
    en: "Two tall spools stand side by side. The inner corners of their ends meet on the upright, and each narrows to a short waist at mid-height.",
    ja: "背の高い輪鼓を二つ並べて立てます。上下の端の内側の角を中心線の上で合わせ、それぞれ高さの中ほどで短くくびれさせます。",
  },
  measured: "The book's spools, in its pixels: 254 high, their ends 105 to 114 across (110 on average) and their waists about 19.5 across. They stand side by side, the inner corners of their ends meeting, so the pair is twice an end's width across. The book's ends are a little wider at the foot than at the top; ours are equal.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, second row, third column from the right: 二ッりんこ", ja: "左頁、二段目、右から三列目「二ッりんこ」" }, read: "2026-11-28", measured: true },
  build: drawn.futatsuRyugoBuild,
});

export const mitsuIrekoRyugo = defineCrest({
  id: "mitsu-ireko-ryugo",
  name: { en: "Three nested string-spun spools", ja: "三つ入れ子輪鼓" },
  reading: "みついれこりゅうご",
  romaji: "mitsu ireko ryūgo",
  frame: "none",
  motifs: [{ motif: "spool-toy", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["三ッ入子りんこ"],
  construction: {
    en: "One spool stands above two others. Its foot fits into the notch between their upper halves, its slanting sides a narrow white from theirs.",
    ja: "輪鼓を一つ、二つの輪鼓の上に置きます。上の輪鼓の下半分を、下の二つの上半分の間のくぼみに入れ、斜めの辺どうしを細い白でへだてます。",
  },
  measured: "The book's spools, in its pixels: 166 to 168 high, their ends 83 to 111 across (97 on average) and their waists about 21 across. The lower two stand 65.5 to either side of the upper one and 84.5 below it. Their slanting sides are then parallel to the upper one's, about 5 apart, as the book has them. The book's ends differ in width; ours are all the average.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, third row, third column from the right: 三ッ入子りんこ", ja: "左頁、三段目、右から三列目「三ッ入子りんこ」" }, read: "2026-11-28", measured: true },
  build: drawn.mitsuIrekoRyugoBuild,
});

export const mitsuNarabiRyugo = defineCrest({
  id: "mitsu-narabi-ryugo",
  name: { en: "Three string-spun spools in a row", ja: "三つ並び輪鼓" },
  reading: "みつならびりゅうご",
  romaji: "mitsu narabi ryūgo",
  frame: "none",
  motifs: [{ motif: "spool-toy", count: 3, arrangement: "rows" }],
  families: [],
  aliases: ["三ッ並びりんこ"],
  construction: {
    en: "Three tall spools stand in a row. The corners of neighbouring ends meet, and each narrows to a short waist at mid-height.",
    ja: "背の高い輪鼓を三つ横に並べます。隣り合う端の角を合わせ、それぞれ高さの中ほどで短くくびれさせます。",
  },
  measured: "The book's spools, in its pixels: 252 high, their ends 85 to 94 across (89 on average, the middle one the widest) and their waists about 17 across. Neighbouring ends meet at their corners, so the row is three ends' widths across. Ours are all the average width.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, fourth row, third column from the right: 三ッ並びりんこ", ja: "左頁、四段目、右から三列目「三ッ並びりんこ」" }, read: "2026-11-28", measured: true },
  build: drawn.mitsuNarabiRyugoBuild,
});

export const mutsuKasaneRyugo = defineCrest({
  id: "mutsu-kasane-ryugo",
  name: { en: "Six string-spun spools in a hexagon", ja: "六つ重ね輪鼓" },
  reading: "むつかさねりゅうご",
  romaji: "mutsu kasane ryūgo",
  frame: "none",
  motifs: [{ motif: "spool-toy", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ重ねりんこ"],
  construction: {
    en: "Six spools fill a hexagon about a small hexagon in the middle. Each runs from an edge of the small one to an edge of the large one, its waist nearer the middle. A narrow kite of white is left above and below, and a broad triangle at each side corner.",
    ja: "六つの輪鼓で、真ん中の小さな六角形のまわりの大きな六角形を埋めます。どれも小さな六角形の辺から大きな六角形の辺まで延び、くびれは中心寄りにあります。上と下には細いたこ形の白が、左右の角には広い三角の白が残ります。",
  },
  measured: "The book's crest, in its pixels from the middle: the large hexagon's corners 148.5 out; the small hexagon's corners 43.8 above and below and 35.4 to either side, so it is a little taller than regular, as the book's is. The side spools' waists stand 55 out and are 20 across. The four slanting spools' waists are drawn towards the upright, from 16.3 out at 54.3 up to 35.3 out at 49.5 up, the averages of the book's four, which differ by up to 10.",
  source: { ...SHINSEN_MONCHO, frame: 13, place: { en: "left page, third row, fourth column from the right: 六ッ重ねりんこ", ja: "左頁、三段目、右から四列目「六ッ重ねりんこ」" }, read: "2026-11-28", measured: true },
  build: drawn.mutsuKasaneRyugoBuild,
});

export const maruNiMitsuRyugo = defineCrest({
  id: "maru-ni-mitsu-ryugo",
  name: { en: "Three string-spun spools in a circle", ja: "丸に三つ輪鼓" },
  reading: "まるにみつりゅうご",
  romaji: "maru ni mitsu ryūgo",
  frame: "ring-medium",
  motifs: [{ motif: "spool-toy", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に三ツりうご"],
  source: { ...MEIJI_MONCHO, frame: 14, place: { en: "left page, second row, fifth column from the right: 丸に三ツりうご", ja: "左頁、二段目、右から五列目「丸に三ツりうご」" }, read: "2026-12-26", measured: true },
  measured: "The circle measures about 149 pixels in radius and the six tips lie 123 to 132 pixels out. Their mean reach in the print is about 85 percent of the radius. The six tips and the six inward corners are equally spaced, on the same lines as the star of three spools in frame 13 of the 1892 book. The central hexagon is ink, with a white line on each edge. The print has no crossing bars. The package's medium ring and its gap put the tips at radius 75.7, slightly nearer the middle than in the print.",
  construction: {
    en: "Three spools cross inside a ring. Their six ends form the points of a star, with a point on either side and two above and below. Six white lines outline the hexagon where the spools cross.",
    ja: "輪の中で三つの輪鼓を交差させます。六つの端が星の先になり、左右に一つずつ、上下に二つずつ出ます。輪鼓が交わる中央の六角形を、六本の白い線で囲みます。",
  },
  build: maruNiMitsuRyugoBuild,
});
