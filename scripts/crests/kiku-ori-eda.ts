import { SHINSEN_MONCHO } from "./books.ts";
import { kikuOriEdaBuild } from "./traced/kiku-ori-eda.ts";
import { defineCrest } from "./util.ts";

export const kikuOriEda = defineCrest({
  id: "kiku-ori-eda",
  name: { en: "Broken-off chrysanthemum branch", ja: "菊折り枝" },
  reading: "きくおりえだ",
  romaji: "kiku ori-eda",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きくをり枝"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 39,
    place: { en: "right page, second row, fourth column from the right: きくをり枝", ja: "右頁、二段目、右から四列目「きくをり枝」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.62 units to a pixel of the full-size scan, and smoothed. The crest is not symmetric in the print and is not made so. The pointed petals run together at the middle of the flower in the print; each is drawn whole, with a white line round it, and they meet in one small dot of ink. The long lines that run down the thick stem are drawn as its grain. Where the print leaves the edges of the two lower leaves open near the stalk, the white line runs on a little way and out.",
  construction: {
    en: "One branch of chrysanthemum, broken off at the lower right with a torn end. An open flower of many pointed petals sits against a ring of five leaves, a half-open flower stands on a side stalk at the upper left, and three pointed leaves spread below.",
    ja: "菊の枝を一本、右下で折った形です。先のとがった花びらの多い花が一輪、まわりの葉五枚の上に開きます。左上の細い枝に半分開いた花が付き、下には先のとがった葉が三枚広がります。",
  },
  build: kikuOriEdaBuild,
});
