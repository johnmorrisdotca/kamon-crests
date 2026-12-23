import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/shin-no-daikon.ts";
import { defineCrest } from "./util.ts";

export const shinNoDaikon = defineCrest({
  id: "shin-no-daikon",
  name: { en: "True daikon", ja: "真の大根" },
  reading: "しんのだいこん",
  romaji: "shin no daikon",
  frame: "none",
  motifs: [{ motif: "daikon", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["真のだいこん"],
  construction: {
    en: "One daikon stands upright with its pointed root in front. Broad, lobed leaves with branching veins curl down on both sides, and a small leaf stands at the crown.",
    ja: "先のとがった大根を一本、まっすぐに立てます。葉脈のある大きな葉が左右に垂れ、根の上に小さな葉が一枚立ちます。",
  },
  measured: "Traced from frame 20, left page, row 4, column 4. The leaves at the two sides follow the print and are not a mirror pair. The root, its collar and the small middle leaf are made mirror-symmetric. One short stem line and one very small cross vein at the lower left are left out. The label gives 真 without its reading, so しん is inferred.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, fourth row, fourth column from the right, 真のだいこん", ja: "左頁、四段目、右から四列目「真のだいこん」" }, read: "2026-12-22", vectorised: true },
  build,
});
