import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./drawn/hanairi-mitsu-kikko-kuzushi.ts";
import { defineCrest } from "./util.ts";

export const hanairiMitsuKikkoKuzushi = defineCrest({
  id: "hanairi-mitsu-kikko-kuzushi",
  name: { en: "Three joined tortoise shells with a flower", ja: "花入り三つ亀甲崩し" },
  reading: "はないりみつきっこうくずし",
  romaji: "hanairi mitsu kikkō kuzushi",
  frame: "none",
  motifs: [{ motif: "tortoise-shell", count: 3, arrangement: "triangle" }, { motif: "karahana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッきつかうくづし"],
  construction: {
    en: "Three regular hexagons joined at the middle, drawn as one thick outline. In the middle is a flower of three petals, each with three round lobes, round a small centre, with a stamen on each petal. The book calls this crest only 三ッきつかうくづし, three broken tortoise shells; “with a flower” (花入り) is our addition, to tell it from the crest of that name without one.",
    ja: "三つの正六角形を中央で合わせ、外まわりを一本の太い帯にします。中央に花を置きます。花びらは三枚で、どれも丸い山が三つあり、小さな花芯を囲みます。花びらにはしべが一本ずつあります。紋帳には「三ッきつかうくづし」とだけあります。花のない同じ名の紋と区別するため、ここでは「花入り」を付けました。",
  },
  measured: "Measured from frame 41. The three hexagons are made regular and equal, the two printed lines of the border are read as the edges of one solid band, and the three petals are made alike and turned at exact thirds.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 41,
    place: { en: "right page, third row, first column from the right: 三ッきつかうくづし", ja: "右頁、三段目、右から一列目「三ッきつかうくづし」" },
    read: "2026-12-22",
    measured: true,
  },
  build,
});
