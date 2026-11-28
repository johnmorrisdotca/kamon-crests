import { SHINSEN_MONCHO } from "./books.ts";
import { cornerManjiInRing, fourAssembledManji, looseManji, roundManji } from "./drawn/manji.ts";
import { mitsuKumiawaseManjiKuzushiBuild } from "./drawn/mitsu-kumiawase-manji-kuzushi.ts";
import { cell } from "./kaku-meyui.ts";
import { MANJI_NOTE } from "./plain-forms.ts";
import { defineCrest } from "./util.ts";

export const manjiMaru = defineCrest({
  id: "manji-maru",
  name: { en: "Round manji", ja: "万字丸" },
  reading: "まんじまる",
  romaji: "manji maru",
  frame: "none",
  motifs: [{ motif: "manji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸卍", "まんじ丸"],
  note: MANJI_NOTE,
  source: cell(30, "right page, row 1, second column from the right: まんじ丸", "右頁、一段目、右から二列目「まんじ丸」"),
  measured:
    "The disk in the book is about 299 pixels across. The four isolated cutouts follow a second circle of radius about 131, then turn down along straight sides about 32 pixels apart. The drawing uses radius 96 outside and 84 for the round edges of the cutouts, with the inward white channels 20 wide.",
  construction: {
    en: "Four white openings cut into a round disc. Each has a compass arc from a common inner circle and a straight-sided channel reaching towards the centre. The four openings turn a quarter turn apart.",
    ja: "丸い地に四つの形を白く抜きます。それぞれの外側は内円の弧を使い、中心へ向かう部分の辺は直線で引きます。四つの白抜きを4分の1回転ずつ離して置きます。",
  },
  build: roundManji,
});

export const manjiKuzushi = defineCrest({
  id: "manji-kuzushi",
  name: { en: "Loose manji", ja: "万字崩し" },
  reading: "まんじくずし",
  romaji: "manji kuzushi",
  frame: "none",
  motifs: [{ motif: "manji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["卍崩し", "隅立て卍崩し", "まんじくづし"],
  note: MANJI_NOTE,
  source: cell(30, "right page, row 2, second column from the right: まんじくづし", "右頁、二段目、右から二列目「まんじくづし」"),
  measured:
    "Each side of the rotated square in the print spans about 225 pixels. A white slit about 6 pixels wide enters about one fifth of a side from its midpoint, reaches towards the middle and sends a branch along the side of the square. The drawing uses a slit 3.8 wide and preserves the branching on all four sides.",
  construction: {
    en: "A square on its corner has four narrow slits, one entering each side. Every slit branches once, with its shorter branch parallel to the side it entered. The four patterns turn the same way.",
    ja: "角を上下左右に向けた正方形の四つの辺に、細いすき間を一つずつ入れます。どのすき間も途中で一度分かれ、短い方は入ってきた辺に平行に伸びます。四つとも同じ向きに回します。",
  },
  build: looseManji,
});

export const yotsuKumiaiManji = defineCrest({
  id: "yotsu-kumiai-manji",
  name: { en: "Four joined manji", ja: "四つ組み合い万字" },
  reading: "よつくみあいまんじ",
  romaji: "yotsu kumiai manji",
  frame: "none",
  motifs: [{ motif: "manji", count: 4, arrangement: "quartered" }],
  families: [],
  aliases: ["四つ組合せ卍", "四ッ組合まんじ"],
  note: MANJI_NOTE,
  source: cell(30, "right page, row 3, second column from the right: 四ッ組合まんじ", "右頁、三段目、右から二列目「四ッ組合まんじ」"),
  measured:
    "The cell has four broad arms reaching about 154 pixels from the middle and about 120 across. The outer slits are about 8 pixels across. The drawing makes the arms straight and equal and retains both the outer slits and the four bends of the central white opening.",
  construction: {
    en: "Four equal, broad arms meet at the centre. Narrow slots cut their edges into repeating square bends. The central opening follows four ruled bends, one each quarter turn.",
    ja: "同じ大きさの太い腕を四つ、中央でつなぎます。縁に細い切れ込みを入れ、直角に曲がる形をくり返します。中央の白抜きは4分の1回転ずつ直角に曲がる直線の形です。",
  },
  build: fourAssembledManji,
});

export const maruNiSumitateManji = defineCrest({
  id: "maru-ni-sumitate-manji",
  name: { en: "Corner-up manji in a circle", ja: "丸に隅立て万字" },
  reading: "まるにすみたてまんじ",
  romaji: "maru ni sumitate manji",
  frame: "ring-thin",
  motifs: [{ motif: "manji", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸に角立ち卍", "丸に隅立て左卍"],
  note: MANJI_NOTE,
  source: cell(30, "right page, row 4, first column from the right: 丸ニ角立まんじ", "右頁、四段目、右から一列目「丸ニ角立まんじ」"),
  measured:
    "The ring in the cell spans about 294 pixels and is about 16 thick. The motif measures about 253 pixels from one tip to the opposite one. The sides are turned 45 degrees, and the four narrow white slits are cut a little to one side of the midpoint of each edge. The drawing uses the thin ring and places the four tips on a circle of radius 82.",
  construction: {
    en: "A square stands on its corner inside a thin ring. One narrow slit runs in from each of its four sides beside the middle, with the same turn at every side. A narrow gap separates the four tips from the ring.",
    ja: "角を上下左右に向けた正方形を細い輪に収めます。四つの辺から中心のそばまで細いすき間を一つずつ入れ、どれも同じ向きにそろえます。四つの先と輪の間には細い白いすき間を残します。",
  },
  build: cornerManjiInRing,
});

export const mitsuKumiawaseManjiKuzushi = defineCrest({
  id: "mitsu-kumiawase-manji-kuzushi",
  name: { en: "Three joined loose manji", ja: "三つ組合せ卍崩し" },
  reading: "みつくみあわせまんじくずし",
  romaji: "mitsu kumiawase manji kuzushi",
  frame: "none",
  motifs: [{ motif: "manji", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["三ッ組合まんじくづし"],
  construction: {
    en: "Join three squares on their corners, two side by side under the corner of the third, as three quarters of one larger square. Each square has a slit entering every side, set off from the side's middle the same way round; where two squares share a side, their two slits are joined along it into a zigzag.",
    ja: "角を立てた正方形を三つ、一つの角の下に二つ並べて、大きな正方形の四分の三の形に組みます。どの正方形にも各辺から切れ込みが入り、辺の真ん中から同じ向きにずらします。二つの正方形が分け合う辺では、二本の切れ込みを辺に沿ってつなぎ、ジグザグにします。",
  },
  measured: "The book's cell, on squares of side 1: each slit set off about 0.15 from its side's middle and running 0.17 to 0.32 in, here 0.27 for all; the joined slits' middle stroke along the shared side about 0.33 long. The print is skewed: its outline's sides lean at about 37 and 42 degrees and its slits disagree by 5 to 10 pixels; here the squares are true and stand at 45 degrees.",
  source: { ...SHINSEN_MONCHO, frame: 30, place: { en: "right page, fourth row, second column from the right: 三ッ組合まんじくづし", ja: "右頁、四段目、右から二列目「三ッ組合まんじくづし」" }, read: "2026-11-29", measured: true },
  note: MANJI_NOTE,
  build: mitsuKumiawaseManjiKuzushiBuild,
});
