import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/oni-kaji-no-ha.ts";
import { defineCrest } from "./util.ts";

export const oniKajiNoHa = defineCrest({
  id: "oni-kaji-no-ha",
  name: { en: "Demon paper-mulberry leaf", ja: "鬼梶の葉" },
  reading: "おにかじのは",
  romaji: "oni kaji no ha",
  frame: "none",
  motifs: [{ motif: "paper-mulberry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["おにかぢの葉"],
  construction: {
    en: "One paper-mulberry leaf has deep lobes and sharp teeth. White veins run from the middle rib into every lobe, and a short stem stands below.",
    ja: "切れ込みの深い、ふちがぎざぎざの梶の葉が一枚です。中央の葉脈から、細い葉脈がすべての葉先へ白く分かれ、下に短い茎がつきます。",
  },
  measured: "Vectorised from frame 17, left page, row 4, column 3. The printed leaf leans a little, and its two sides differ in their teeth and veins. The left side is drawn, set upright and mirrored exactly. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "left page, fourth row, third column from the right: おにかぢの葉", ja: "左頁、四段目、右から三列目「おにかぢの葉」" }, read: "2026-12-23", vectorised: true },
  build,
});
