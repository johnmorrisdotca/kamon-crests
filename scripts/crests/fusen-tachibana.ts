import { MEIJI_MONCHO } from "./books.ts";
import { fusenTachibanaBuild } from "./drawn/fusen-tachibana.ts";
import { defineCrest } from "./util.ts";

export const fusenTachibana = defineCrest({
  id: "fusen-tachibana",
  name: { en: "Floating-line tachibana", ja: "浮線橘" },
  reading: "ふせんたちばな",
  romaji: "fusen tachibana",
  frame: "none",
  motifs: [{ motif: "tachibana", count: 1, arrangement: "single" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 24, place: { en: "left page, first row, fourth column from the right: ふせんたち花", ja: "左頁、一段目、右から四列目「ふせんたち花」" }, read: "2026-12-24", measured: true },
  measured: "Read with the outer circle at 96 units. Each side is the mean of the two printed ones, which differ by up to 9 units, and both sides are equal here. The leaves, the tendrils and the fruit are ink and the space under the arch of leaves is left open. The fruit and its three arches are the ones drawn for the package's other tachibana of this book. The three lobes of the calyx carry one white mark each where the print has a dark curl.",
  construction: {
    en: "One tachibana fruit with a heart-shaped top sits low in a circle made by its own two long leaves, which rise from the foot of the stalk and close at the top. Two white lines run along each long leaf as its midrib. One pointed leaf stands on the fruit, a shorter leaf spreads on each side, and two tendrils arch over it and curl in where they meet.",
    ja: "上がハート形にくぼんだ橘の実を下寄りに置き、茎のもとから伸びる二枚の長い葉が左右から上へまわって円をつくります。長い葉には、二本の白い線で真ん中の筋を入れます。実の上に先のとがった葉が一枚立ち、左右に短い葉が広がります。二本のつるが葉の上で弓形になり、出合うところで内へ巻きます。",
  },
  placementBuild: { module: new URL("./drawn/fusen-tachibana.ts", import.meta.url), export: "fusenTachibanaBuild" },
  build: fusenTachibanaBuild,
});
