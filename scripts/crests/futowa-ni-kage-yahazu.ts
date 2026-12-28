import { MEIJI_MONCHO } from "./books.ts";
import { futowaNiKageYahazuBuild } from "./drawn/futowa-ni-kage-yahazu.ts";
import { defineCrest } from "./util.ts";

export const futowaNiKageYahazu = defineCrest({
  id: "futowa-ni-kage-yahazu",
  name: { en: "Outlined arrow nock in a thick ring", ja: "太輪に陰矢筈" },
  reading: "ふとわにかげやはず",
  romaji: "futowa ni kage yahazu",
  frame: "ring-thick",
  motifs: [{ motif: "arrow-nock", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["太わかけ矢はづ"],
  source: { ...MEIJI_MONCHO, frame: 33, place: { en: "left page, first row, fourth column from the right: 太わかけ矢はづ", ja: "左頁、一段目、右から四列目「太わかけ矢はづ」" }, read: "2026-12-26", measured: true },
  measured: "Frame 33, about 1.6 print pixels to the unit. The thick ring is 32 wide at radius 96. The nock is 72 across at the tips, 52 at the lower corners. Its two sides are averaged and reflected. The print touches the rim at the prongs and foot. The package's 3.5 units of white separate them here. The dot in the opening is a centre mark.",
  construction: {
    en: "One upright arrow nock in a thick ring. A smaller opening follows the notch at the top and the point at the foot.",
    ja: "太い輪の中に矢筈を一つ立てます。上の切れ込みと下のとがった先に沿って、内側を一回り小さく白く抜きます。",
  },
  build: futowaNiKageYahazuBuild,
});
