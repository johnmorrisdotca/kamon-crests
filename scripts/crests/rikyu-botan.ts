import { SHINSEN_MONCHO } from "./books.ts";
import { rikyuBotanBuild } from "./traced/rikyu-botan.ts";
import { defineCrest } from "./util.ts";

export const rikyuBotan = defineCrest({
  id: "rikyu-botan",
  name: { en: "Rikyu peony", ja: "利休牡丹" },
  reading: "りきゅうぼたん",
  romaji: "rikyū botan",
  frame: "none",
  motifs: [{ motif: "peony", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["利休ぼたん"],
  construction: {
    en: "A large flower of five petals sits in the middle, its petals marked only by five short white lines at the edge. On each side a wide three-pointed leaf and a smaller one below it show from behind. A straight stem rises from the top to a fork with two notched leaves and ends in a round bud with sepals. Below, two stalks cross and curl up at the ends.",
    ja: "中央に五枚の花びらの大きな花を置きます。花びらの境は、縁の五本の短い白い線だけで示します。左右の後ろから、先が三つに分かれた広い葉と、その下に小さめの葉がのぞきます。上にはまっすぐな茎が伸び、切れ込みのある葉を二枚付け、がくのある丸いつぼみで終わります。下では二本の茎が交わり、先が上へ巻きます。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.63 units to a pixel of the full-size scan. The wide side leaves are the mean of the printed pair: the left one stands about 11 units higher than the right one in the print, so each of ours stands up to about 7 units from its own. The bottom petal line is moved about 7 units to the middle, and the crossed stalks about 4 units left. The small upper leaves have three veins each, as on the printed right leaf; the left one is partly clotted. The white lines are 2 wide and the veins 1.8. The two printed halves differ: one half is drawn and mirrored, and only the crossing of the stalks keeps its over and under. The lower leaves follow the printed right leaf. The printed left side leaf has a fourth short line, which is left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 9,
    place: { en: "left page, second row, third column from the right: 利休ぼたん", ja: "左頁、二段目、右から三列目「利休ぼたん」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: rikyuBotanBuild,
});
