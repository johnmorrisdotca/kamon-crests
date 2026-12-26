import { MEIJI_MONCHO } from "./books.ts";
import { itsutsuTachibanaBuild } from "./drawn/itsutsu-tachibana.ts";
import { defineCrest } from "./util.ts";

export const itsutsuTachibana = defineCrest({
  id: "itsutsu-tachibana",
  name: { en: "Five tachibanas", ja: "五つ橘" },
  reading: "いつつたちばな",
  romaji: "itsutsu tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ツたちばな"],
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "left page, second row, first column from the right: 五ツたちばな", ja: "左頁、二段目、右から一列目「五ツたちばな」" }, read: "2026-12-26", measured: true },
  measured: "Frame 24, about 1.6 print pixels to the unit. The fruit is about 44 across, its foot 45 from the middle. The five long leaves reach 92 to 98. All reach 96 here. The fruit and its three shorter leaves are set at equal fifths, with the long leaves midway between them. The fruit takes its three white arches from the heart-topped tachibana of frames 24 and 25. The small round centre is plain.",
  construction: {
    en: "Five tachibana fruits stand on short stems around a round centre. Three pointed leaves show behind each fruit and one long leaf fills each space between fruits.",
    ja: "丸い中心から短い茎を五本伸ばし、橘の実を一つずつ置きます。実の後ろから先のとがった葉が三枚ずつのぞき、実と実の間に長い葉を一枚ずつ入れます。",
  },
  build: itsutsuTachibanaBuild,
});
