import { SHINSEN_MONCHO } from "./books.ts";
import { itomakiBuild, mitsuIrekoItomakiBuild } from "./drawn/itomaki.ts";
import { itotsukiItomakiBuild } from "./drawn/itotsuki-itomaki.ts";
import { mutsuItomakiBuild } from "./drawn/mutsu-itomaki.ts";
import { defineCrest } from "./util.ts";
import { maruNiMitsuYoseItoBuild } from "./drawn/yose-ito.ts";

export const mitsuIrekoItomaki = defineCrest({
  id: "mitsu-ireko-itomaki",
  name: { en: "Three nested thread spools", ja: "三つ入れ子糸巻" },
  reading: "みついれこいとまき",
  romaji: "mitsu ireko itomaki",
  frame: "none",
  motifs: [{ motif: "thread-spool", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["三ッ入子いとまき", "三つ入子糸巻"],
  construction: {
    en: "Concave-sided spool outlines nest about one centre. Their inward-bowing sides sit between four outward points.",
    ja: "辺のくぼんだ糸巻の輪郭を、中心をそろえて入れ子にします。内側へ曲がる辺の間に四つの角が出ます。",
  },
  measured: "Four profiles of about 157, 114, 74 and 35 in reach can be seen in the cell. The layout uses 96, 71, 47 and 23, and follows the same concave shape at each size.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, second row, second column from the right: 三ッ入子いとまき", ja: "左頁、二段目、右から二列目「三ッ入子いとまき」" }, read: "2026-11-26", measured: true },
  build: mitsuIrekoItomakiBuild,
});

export const itomaki = defineCrest({
  id: "itomaki",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: the book prints a single plain spool nowhere; its 三ッ入子いとまき (frame 7, left page, second row, second column from the right), the package's mitsu-ireko-itomaki, nests spools about one centre, and its 糸付いとまき (frame 7, left page, third row, second column from the right) is a board wound with thread, another form. This is the outermost spool of the nested cell alone, at the same size.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳に、糸巻一つだけの図はありません。「三ッ入子いとまき」（7コマ、左頁、二段目、右から二列目。このパッケージの「三つ入れ子糸巻」）は、中心をそろえて糸巻を入れ子にした形で、「糸付いとまき」（7コマ、左頁、三段目、右から二列目）は糸を巻いた別の形です。この紋は、入れ子の図のいちばん外の糸巻だけを、同じ大きさで描いたものです。",
  },
  name: { en: "Thread spool", ja: "糸巻" },
  reading: "いとまき",
  romaji: "itomaki",
  frame: "none",
  motifs: [{ motif: "thread-spool", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["いとまき", "糸巻き", "spool"],
  construction: {
    en: "One concave-sided spool. Its four sides bow inward between four outward points, and a smaller profile of the same shape leaves the middle white.",
    ja: "辺のくぼんだ糸巻を一つ描きます。四つの辺は四つの角の間で内側へ曲がり、同じ形の小さい輪郭で真ん中を白く抜きます。",
  },
  build: itomakiBuild,
});

export const mutsuItomaki = defineCrest({
  id: "mutsu-itomaki",
  name: { en: "Six thread-spool plates", ja: "六つ糸巻" },
  reading: "むついとまき",
  romaji: "mutsu itomaki",
  frame: "none",
  motifs: [{ motif: "thread-spool", count: 6, arrangement: "radial" }],
  families: [],
  aliases: ["六ッ糸巻"],
  construction: {
    en: "Six spool plates turn like a pinwheel about a flower of six lens petals on a round boss. Each plate runs out from the tip of one petal to the tip of the next, its outer edge drawn in between two horns, the clockwise horn farther out.",
    ja: "六枚の糸巻の板を、丸い芯と六枚のレンズ形の花びらのまわりに風車のように回して置きます。どの板も一枚の花びらの先から次の花びらの先まで広がり、外の辺は二つの角の間でくぼみ、時計回り側の角がより外に出ます。",
  },
  measured: "The book's crest, in its pixels from the boss's centre: the boss 25 in radius; the petals lenses from inside it to tips 105.7 out, 22 across at 65 out, a sixth of a turn apart. Each plate's near horn stands 132.2 out, 4.6 degrees anticlockwise of its petal, and its far horn 169 out, 29.8 degrees clockwise (the book's six differ by about 3 degrees); the outer edge is an arc through 132.8 out at 15.8 degrees, and the far side an arc through 142.2 out at 38.6 degrees to the next petal's tip. The flower lies over the plates with a white of 2.5.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, first row, second column from the right: 六ッ糸巻", ja: "左頁、一段目、右から二列目「六ッ糸巻」" }, read: "2026-11-28", measured: true },
  build: mutsuItomakiBuild,
});

export const maruNiMitsuYoseIto = defineCrest({
  id: "maru-ni-mitsu-yose-ito",
  name: { en: "Three gathered skeins in a circle", ja: "丸に三つ寄せ糸" },
  reading: "まるにみつよせいと",
  romaji: "maru ni mitsu yose ito",
  frame: "ring-medium",
  motifs: [{ motif: "thread-spool", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ三ッよせいと"],
  construction: {
    en: "Three straight-sided skeins of thread point in from a ring to a round knot, a third of a turn apart. The knot's three tabs stand out between them.",
    ja: "まっすぐな辺の糸の束を三つ、三分の一回転ずつ、輪から丸い結び目へ向けて置きます。結び目の三つのつまみは束の間に出ます。",
  },
  measured: "The book's crest, in its pixels from the ring's centre: the ring from 125.5 to 149.5, drawn at that width (0.16 of its radius); each skein's outer corners 121 out and 20 degrees either side of its middle, its inner corners 50 out and 40 degrees either side (the book's lower two lean a little); the knot a disc of 20, its tabs 15 wide and reaching 52 out. The book's knot also shows two small loops of cord beside the lower tab, left out here.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, first row, third column from the right: 丸ニ三ッよせいと", ja: "左頁、一段目、右から三列目「丸ニ三ッよせいと」" }, read: "2026-11-28", measured: true },
  build: maruNiMitsuYoseItoBuild,
});

export const itotsukiItomaki = defineCrest({
  id: "itotsuki-itomaki",
  name: { en: "Spool wound with thread", ja: "糸付き糸巻" },
  reading: "いとつきいとまき",
  romaji: "itotsuki itomaki",
  frame: "none",
  motifs: [{ motif: "thread-spool", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸付いとまき", "糸付糸巻"],
  construction: {
    en: "A square board stands on its corner. Four hanks of thread, each of six strands, lie along its four sides and turn about the middle like a windmill. Each hank starts beneath the one before it, fans a little as it goes, and ends in six round ends that pass over the next edge of the board. The board shows at the four corners and as a small square in the middle.",
    ja: "四角い板を角で立てます。六筋ずつの糸の束を四つ、板の四辺に沿って置き、真ん中のまわりを風車のように回します。束は前の束の下から出て、少し開きながら進み、板の次の辺を越えて丸い端を六つ並べます。板は四つの角と、真ん中の小さな四角に見えます。",
  },
  measured: "The board's corners are printed 92 to 98 units from the centre and are drawn 96 out. The four hanks end 8, 18, 25 and 31 units from the nearest corner of the board and are 41 to 48 wide there; each is drawn 2 units along the edge from its middle, 45 wide, in six strands 7.5 apart with white lines 2 wide. The inner edge of a hank leans 6 degrees from the board's side and the outer edge 14, so the hank fans, as the print's do by 6 to 18 degrees. The round ends pass 5 units over the edge; the print's pass 2 to 9.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, third row, second column from the right: 糸付いとまき", ja: "左頁、三段目、右から二列目「糸付いとまき」" }, read: "2026-12-22", measured: true },
  build: itotsukiItomakiBuild,
});
