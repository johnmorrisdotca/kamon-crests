import { SHINSEN_MONCHO } from "./books.ts";
import { ichoKuzushiGionMamoriBuild } from "./traced/icho-kuzushi-gion-mamori.ts";
import { defineCrest } from "./util.ts";

export const ichoKuzushiGionMamori = defineCrest({
  id: "icho-kuzushi-gion-mamori",
  name: { en: "Gion charm broken into ginkgo leaves", ja: "銀杏崩し祇園守" },
  reading: "いちょうくずしぎおんまもり",
  romaji: "ichō kuzushi gion mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }, { motif: "ginkgo", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["いてうくづしぎおん守"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "left page, fourth row, fourth column from the right: いてうくづしぎおん守", ja: "左頁、四段目、右から四列目「いてうくづしぎおん守」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Two crossed scrolls lie on a ring, the one rising to the right in front, and four ginkgo leaves with waved edges and small curls go round them: one over the top, one on each side, one split below around a slim stem. The side leaves and the halves of the lower leaf are printed unevenly, up to nine units apart; here each pair is averaged and mirrored. The left leaf keeps its three veins and the right its five, as printed. The curls are drawn as round white drops open to the edge, and the short ends of the ring beside the lower leaf, two small chips in the print, are left out.",
  construction: {
    en: "Strike the ring and lay two straight scrolls across it at right angles, cutting the ring and the back scroll with white lines. Draw one side leaf with a waved edge and mirror it, then the lower leaf with its stem, and bend the long upper leaf from the end of the front scroll over the top. Leave the veins as thin white lines.",
    ja: "輪を打ち、まっすぐな巻物を二本、直角に交わらせて置きます。重なるところは白い線で切ります。ふちの波打った銀杏の葉を片側に描いて左右に返し、下には軸のある葉を置き、上には手前の巻物の端から長い葉を回します。葉の筋は細い白い線で残します。",
  },
  build: ichoKuzushiGionMamoriBuild,
});
