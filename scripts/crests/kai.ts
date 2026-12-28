import { mitsuHamaguriBuild, maruNiFutatsuHamaguriBuild, maruNiMitsuHamaguriBuild, mitsuKumiawaseItayagaiBuild, yotsuItayagaiBuild, mukaiItayagaiBuild } from "./drawn/kai.ts";
import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { hitotsuHamaguriBuild } from "./drawn/hitotsu-hamaguri.ts";
import { hanareMitsuItayagaiBuild } from "./drawn/hanare-mitsu-itayagai.ts";
import { mitsuItayagaiBuild } from "./drawn/mitsu-itayagai.ts";
import { defineCrest } from "./util.ts";

export const mitsuHamaguri = defineCrest({
  id: "mitsu-hamaguri",
  name: { en: "Three clams", ja: "三つ蛤" },
  reading: "みつはまぐり",
  romaji: "mitsu hamaguri",
  frame: "none",
  motifs: [{ motif: "shell", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッ蛤"],
  construction: { en: "Three open clams turn about the centre. Compass arcs define both valves and their growth lines.", ja: "開いた蛤を三つ、中心のまわりに並べます。二枚の殻と成長線をコンパスの円弧で描きます。" },
  measured: "The three shells share a hinge near the middle. The open edge is on the same side of each shell, and short growth marks run across its broad face.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, third row, third column from the right: 三ッ蛤", ja: "左頁、三段目、右から三列目「三ッ蛤」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuHamaguriBuild(c);
  },
});

export const maruNiFutatsuHamaguri = defineCrest({
  id: "maru-ni-futatsu-hamaguri",
  name: { en: "Two clams in a circle", ja: "丸に二つ蛤" },
  reading: "まるにふたつはまぐり",
  romaji: "maru ni futatsu hamaguri",
  frame: "ring-thin",
  motifs: [{ motif: "shell", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ二ッ蛤"],
  construction: { en: "Two open clams lie across the circle, one high and one low. The near shell has crossing white growth marks.", ja: "開いた蛤を上下に一つずつ置き、細輪に収めます。手前の貝に、交差する白い成長線を入れます。" },
  measured: "The lower shell is larger and its markings are more closely ruled. The upper shell keeps sparser growth marks.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, second row, third column from the right: 丸ニ二ッ蛤", ja: "左頁、二段目、右から三列目「丸ニ二ッ蛤」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiFutatsuHamaguriBuild(c);
  },
});

export const maruNiMitsuHamaguri = defineCrest({
  id: "maru-ni-mitsu-hamaguri",
  name: { en: "Three clams in a circle", ja: "丸に三つ蛤" },
  reading: "まるにみつはまぐり",
  romaji: "maru ni mitsu hamaguri",
  frame: "ring-thin",
  motifs: [{ motif: "shell", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸ニ三ッ蛤"],
  construction: { en: "Three clams, each with a narrow opening and short growth marks, turn inside a thin ring.", ja: "口が細く開き、短い成長線を入れた蛤を三つ、中心のまわりに並べ、細輪に収めます。" },
  measured: "The three shells have rounder shoulders and fewer marks than the unframed three clams in the cell above. The narrow white pockets keep the shells distinct.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, fourth row, third column from the right: 丸ニ三ッ蛤", ja: "左頁、四段目、右から三列目「丸ニ三ッ蛤」" }, read: "2026-11-26", measured: true },
  build(c) {
    maruNiMitsuHamaguriBuild(c);
  },
});

export const mitsuKashiraAwaseItayagai = defineCrest({
  id: "mitsu-kashira-awase-itayagai",
  name: { en: "Three scallop shells, heads together", ja: "三つ頭合わせ板屋貝" },
  reading: "みつかしらあわせいたやがい",
  romaji: "mitsu kashira awase itayagai",
  frame: "none",
  motifs: [{ motif: "shell", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ頭合いたら貝"],
  construction: { en: "Three scallop shells open from their hinges towards the centre. The outer ribs are longer, leaving a three-sided opening between the shells.", ja: "板屋貝を三つ、蝶番から中心へ向けて広げます。端の筋を長くし、貝の間に三角形の空きを残します。" },
  measured: "The three hinges stand near the points of an equilateral triangle. The dots and transverse lines on the shell ribs use uniform widths.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "right page, third row, first column from the right: 三ツ頭合いたら貝", ja: "右頁、三段目、右から一列目「三ツ頭合いたら貝」" }, read: "2026-11-26", measured: true },
  build(c) {
    mitsuKumiawaseItayagaiBuild(c);
  },
});

export const yotsuItayagai = defineCrest({
  id: "yotsu-itayagai",
  name: { en: "Four scallop shells", ja: "四つ板屋貝" },
  reading: "よついたやがい",
  romaji: "yotsu itayagai",
  frame: "none",
  motifs: [{ motif: "shell", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["四ッいたや貝"],
  construction: { en: "Four scallops spread outward from a small opening. Each fan is made from rounded ribs marked with small pits and seams.", ja: "中心に小さな空きを残し、板屋貝を四方へ広げます。丸い先の筋に、小さなくぼみと白い線を入れます。" },
  measured: "The four hinges point towards an opening, and the rounded tips of the fans form an almost circular perimeter.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "right page, fourth row, first column from the right: 四ッいたや貝", ja: "右頁、四段目、右から一列目「四ッいたや貝」" }, read: "2026-11-26", measured: true },
  build(c) {
    yotsuItayagaiBuild(c);
  },
});

export const mukaiItayagai = defineCrest({
  id: "mukai-itayagai",
  name: { en: "Facing scallop shells", ja: "向かい板屋貝" },
  reading: "むかいいたやがい",
  romaji: "mukai itayagai",
  frame: "none",
  motifs: [{ motif: "shell", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["向ひいたや貝"],
  construction: { en: "Two scallops face one another at their hinges. The ribs alternate between round pits and short white seams.", ja: "板屋貝を二つ、蝶番を向かい合わせて置きます。筋には、丸いくぼみと短い白い線を交互に入れます。" },
  measured: "The rounded side panels stay inside the circular outline and fold across the seam. Three growth lines cross each side panel.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "right page, second row, first column from the right: 向ひいたや貝", ja: "右頁、二段目、右から一列目「向ひいたや貝」" }, read: "2026-11-26", measured: true },
  build(c) {
    mukaiItayagaiBuild(c);
  },
});

export const mitsuItayagai = defineCrest({
  id: "mitsu-itayagai",
  name: { en: "Three scallop shells", ja: "三つ板屋貝" },
  reading: "みついたやがい",
  romaji: "mitsu itayagai",
  frame: "none",
  motifs: [{ motif: "shell", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツいたら貝"],
  source: { ...MEIJI_MONCHO, frame: 7, place: { en: "left page, first row, third column from the right: 三ツいたら貝", ja: "左頁、一段目、右から三列目「三ツいたら貝」" }, read: "2026-12-26", measured: true },
  measured: "The spread is about 319 pixels across, with hinges about 65 pixels wide. Each fan has five ribs, with two pairs of marks on each outer rib and one pair on each of the three inner ribs. The three fans are made equal at 120 degrees. The small opening follows the inward edges of the three hinges and the roots of the flaps. The slant and the unequal ends of the pointed flaps are balanced, with two short folds at each root.",
  construction: {
    en: "Three scallops spread out from their hinges around a small triangular opening. Each shell has five broad ribs. The middle three ribs each carry a pair of white arcs, and the two outer ribs each carry two pairs. A pointed flap covers each join between shells, with two short folds at its base.",
    ja: "三つの板屋貝を、小さな三角のすき間のまわりに蝶番を内側にして広げます。貝ごとに太い筋を五本並べます。中央の三本には白い弧を二本ずつ、両端の二本には二本ずつ二組入れます。貝と貝の境には先のとがったひれを一つずつ重ね、根元に短い折り目を二本入れます。",
  },
  build: mitsuItayagaiBuild,
});

export const hanareMitsuItayagai = defineCrest({
  id: "hanare-mitsu-itayagai",
  name: { en: "Three separate scallop shells", ja: "離れ三つ板屋貝" },
  reading: "はなれみついたやがい",
  romaji: "hanare mitsu itayagai",
  frame: "none",
  motifs: [{ motif: "shell", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["はなれ三ツいたら貝"],
  source: { ...MEIJI_MONCHO, frame: 7, place: { en: "left page, first row, fourth column from the right: はなれ三ツいたら貝", ja: "左頁、一段目、右から四列目「はなれ三ツいたら貝」" }, read: "2026-12-26", measured: true },
  measured: "The three fans are about 218 to 231 pixels wide at the tips. Each opens into five ribs with a curved cap and two rounded side ears, with a hinge about 50 pixels wide. The centre disc is about 80 pixels across. The fans are made equal at 120 degrees. Each side curves in one arc from the end of the fan to the hinge, exposing the rounded ear behind it. The disc sits behind all three hinges.",
  construction: {
    en: "Three scallops spread out from a small disc. Each has five ribs and a rounded ear on either side of its hinge. The hinges lie over the disc, and the wide ends of the shells stand apart.",
    ja: "小さな円のまわりに板屋貝を三つ広げます。貝には五本の筋があり、蝶番の左右に丸い耳が一つずつ付いています。蝶番を円の上に重ね、広がった先は互いに離します。",
  },
  build: hanareMitsuItayagaiBuild,
});

export const hitotsuHamaguri = defineCrest({
  id: "hitotsu-hamaguri",
  name: { en: "One clam", ja: "一つ蛤" },
  reading: "ひとつはまぐり",
  romaji: "hitotsu hamaguri",
  frame: "none",
  motifs: [{ motif: "shell", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ツはまぐり"],
  source: { ...MEIJI_MONCHO, frame: 8, place: { en: "left page, second row, second column from the right: 一ツはまぐり", ja: "左頁、二段目、右から二列目「一ツはまぐり」" }, read: "2026-12-26", measured: true },
  measured: "The shell is about 312 pixels wide and 221 high. The seam, its short hatching, the dashes and the upper arcs all use a width of 1.8 units. The faint dots and joined marks in the print make the counts approximate. The stippling on the left is set in two rows of twelve, with ten short strokes along the seam. The five rows of dashes have 13, 17, 17, 16 and 14 marks. Their spacing is regular within each row and their length increases towards the foot.",
  construction: {
    en: "A curved seam runs from the left edge of the clam to the top. Two rows of dots follow the smaller valve, and short marks fringe the seam. Five rows of white dashes spread across the larger valve. The dashes grow longer towards the foot. Two groups of three short curves sit at the upper right.",
    ja: "蛤の左端から上まで弧を引いて殻を分けます。小さい殻に点を二列並べ、殻の境に短い筋を添えます。大きい殻には白い短い筋を五列に広げ、下に行くほど長くします。右上には短い弧を三本ずつ二組入れます。",
  },
  build: hitotsuHamaguriBuild,
});
