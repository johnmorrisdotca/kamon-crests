import { MEIJI_MONCHO } from "./books.ts";
import { yosujiIchoKuzushiGionMamoriBuild } from "./drawn/yosuji-icho-kuzushi-gion-mamori.ts";
import { defineCrest } from "./util.ts";

export const yosujiIchoKuzushiGionMamori = defineCrest({
  id: "yosuji-icho-kuzushi-gion-mamori",
  name: { en: "Gion amulet with ginkgo leaves (four upper veins)", ja: "銀杏崩し祇園守（四筋）" },
  reading: "いちょうくずしぎおんまもりよすじ",
  romaji: "ichō kuzushi gion mamori, yosuji",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }, { motif: "ginkgo", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["いてうくづしぎをんまもり"],
  source: { ...MEIJI_MONCHO, frame: 35, place: { en: "right page, second row, first column from the right: いてうくづしぎをんまもり", ja: "右頁、二段目、右から一列目「いてうくづしぎをんまもり」" }, read: "2026-12-26", measured: true },
  measured: "Frame 35, about 1.7 pixels per unit. The ring has radii 51 and 35. The two strips are about 26 wide and cross at a right angle. The crest has four curved lines in the broad top leaf, three main veins on the left and five on the right, and a pointed central blade in the lower leaf. The paired outer edges and curls are made equal. The second curve from the top meets a single curl of radius 5 above the left strip. The lower leaf covers the bottom of the ring between the strips.",
  construction: {
    en: "Two strips cross over a ring, the one rising to the right on top. Each has a rounded upper end. Four ginkgo leaves surround them. Four white curves run across the top leaf. The second from the top curls at the left end. The side leaves have curled edges and the lower one has a long narrow middle.",
    ja: "輪の上で二本の帯が交差し、右上がりの帯が上に重なります。帯の上の端は丸く、まわりに銀杏の葉が四枚あります。上の葉には白い弧が四本走り、上から二本目は左端で巻きます。左右の葉の縁は巻き、下の葉の中央は細長く伸びます。",
  },
  build: yosujiIchoKuzushiGionMamoriBuild,
});
