import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/oni-kaji-no-ha-bishi.ts";
import { defineCrest } from "./util.ts";

export const oniKajiNoHaBishi = defineCrest({
  id: "oni-kaji-no-ha-bishi",
  name: { en: "Demon paper-mulberry leaf lozenge", ja: "鬼梶の葉菱" },
  reading: "おにかじのはびし",
  romaji: "oni kaji no ha bishi",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おにかぢのはびし"],
  construction: {
    en: "One paper-mulberry leaf with sharp teeth spreads its lobes into a lozenge. White veins run from the middle rib into every lobe, and a short stem stands below.",
    ja: "ぎざぎざの鋭い梶の葉が一枚、切れ込みのある葉先を広げて菱の形を作ります。中央の葉脈から、細い葉脈がすべての葉先へ白く分かれ、下に短い茎がつきます。",
  },
  measured: "Vectorised from frame 17, left page, row 2, column 3. The printed leaf leans a little, and its two sides differ in their teeth and veins. The left side is drawn, set upright and mirrored exactly. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, second row, third column from the right: おにかぢのはびし", ja: "左頁、二段目、右から三列目「おにかぢのはびし」" }, read: "2026-12-23", vectorised: true },
  build,
});
