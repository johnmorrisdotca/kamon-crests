import { SHINSEN_MONCHO } from "./books.ts";
import { kudariKameBuild } from "./traced/kudari-kame.ts";
import { defineCrest } from "./util.ts";

export const kudariKame = defineCrest({
  id: "kudari-kame",
  name: { en: "Descending turtle", ja: "下り亀" },
  reading: "くだりがめ",
  romaji: "kudari game",
  frame: "none",
  motifs: [{ motif: "turtle", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くだり亀"],
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, third row, first column from the right: くだり亀", ja: "左頁、三段目、右から一列目「くだり亀」" }, read: "2026-12-22", vectorised: true },
  measured: "The mantle fills a circle roughly 330 pixels across in the cell. The shell hangs high in it, its narrow point at the top and its head and claws below the shoulders. The white opening extends from the head to the lower rim, where the two sweeps meet in a band about 2 units thick. The irregular side plates and their marks are reflected about the shell axis, while the head turns to the left. The hair lines are distributed in the directions of the three printed sweeps.",
  construction: {
    en: "Lay a circular mantle around the long opening and cut the white hair lines in three sweeps. Set the upright shell point up and lay the paired plates across it. Add the two feet at the shoulders and the left-looking head below.",
    ja: "細長い開きのまわりに蓑毛を円く置き、三つの流れに白い筋を入れます。甲羅の先を上に向け、左右に対をなす甲板を並べます。両肩に足を置き、下に左向きの頭を添えます。",
  },
  build: kudariKameBuild,
});
