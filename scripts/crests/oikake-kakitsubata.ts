import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/oikake-kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const oikakeKakitsubata = defineCrest({
  id: "oikake-kakitsubata",
  name: { en: "Chasing irises", ja: "追い掛け杜若" },
  reading: "おいかけかきつばた",
  romaji: "oikake kakitsubata",
  frame: "none",
  motifs: [{ motif: "rock-iris", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["おひかけ杜若"],
  construction: {
    en: "Two irises follow each other round a circle. Their long leaves sweep along the edge and make the circle, and a small veined leaf on a stalk lies beside each flower.",
    ja: "二輪の杜若が、円を描いて互いを追います。長い葉がふちに沿って流れて円を作り、それぞれの花のそばでは、葉脈のある小さな葉が茎の先につきます。",
  },
  measured: "Traced from frame 17, right page, row 2, column 4. The two halves follow the print and are not an exact half turn of each other. There is no separate ring: the rim is four long leaves, set on one true circle. The veins of the two small leaves stop inside the edge, and the two narrowest rim leaves are a little wider than printed. One very short vein in the upper small leaf is left out.",
  source: { ...SHINSEN_MONCHO, frame: 17, place: { en: "right page, second row, fourth column from the right, おひかけ杜若", ja: "右頁、二段目、右から四列目「おひかけ杜若」" }, read: "2026-12-22", vectorised: true },
  build,
});
