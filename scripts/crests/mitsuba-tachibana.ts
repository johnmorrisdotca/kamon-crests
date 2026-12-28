import { MEIJI_MONCHO } from "./books.ts";
import { mitsubaTachibanaBuild } from "./drawn/mitsuba-tachibana.ts";
import { defineCrest } from "./util.ts";

export const mitsubaTachibana = defineCrest({
  id: "mitsuba-tachibana",
  name: { en: "Three-leaf tachibana", ja: "三つ葉橘" },
  reading: "みつばたちばな",
  romaji: "mitsuba tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ツは立花"],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "right page, first row, second column from the right: 三ツは立花", ja: "右頁、一段目、右から二列目「三ツは立花」" }, read: "2026-12-26", measured: true },
  measured: "Frame 25, about 1.7 print pixels to the unit. The upright leaf is 127 long and 62 wide. The two outer leaves reach 93 and 97 from the stem, set at 95. The two rounded lobes and their open arches are averaged and reflected, with the leaf over them. The stem is 26 across at the foot. The character between 三ツ and 立花 is indistinct.",
  construction: {
    en: "A tall pointed leaf stands between two round lobes, each with a curved white line. Two more leaves spread out from a short stem below.",
    ja: "先のとがった長い葉を丸い二つのふくらみの間に立て、それぞれのふくらみに白い弧を一本入れます。下の短い茎から葉を二枚広げます。",
  },
  build: mitsubaTachibanaBuild,
});
