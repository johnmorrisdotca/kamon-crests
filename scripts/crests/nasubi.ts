// Eggplants (nasubi), measured from the labelled cells in the 1892 crest book.
import { SHINSEN_MONCHO } from "./books.ts";
import { maruNiHaTsukiNasubiBuild } from "./drawn/nasubi.ts";
import { defineCrest } from "./util.ts";

export const maruNiHaTsukiNasu = defineCrest({
  id: "maru-ni-ha-tsuki-nasu",
  name: { en: "Eggplant with leaves in a circle", ja: "丸に葉付き茄子" },
  reading: "まるにはつきなすび",
  romaji: "maru ni ha tsuki nasubi",
  frame: "ring-medium",
  motifs: [{ motif: "eggplant", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["丸ニ葉つきなすび", "maru ni hatsuki nasu", "aubergine"],
  construction: {
    en: "One eggplant stands upright in a ring. Its calyx has a point in the middle and narrows to a straight stalk with a cut end, a narrow sheath to each side. A broad toothed leaf spreads from the stalk to each side, its veins white, its lower edge rolled where it follows the ring. The right half is the left half turned over.",
    ja: "輪の中に、茄子を一つ立てます。へたは中央がとがり、下へ細くなってまっすぐな茎につながります。茎の下は切り口で、左右に細い葉の付け根が沿います。茎の左右に、ぎざぎざのある広い葉を一枚ずつ広げ、葉脈を白く残します。葉の下の縁は輪に沿って巻いています。右半分は左半分を裏返した形です。",
  },
  note: {
    en: "In the cell the leaves touch the ring and the two leaves differ a little. Here the leaves stop at the package's white inside the ring, and the right leaf is the left leaf mirrored. The print's fruit and stalk stand about 2 units apart; here both are on the centre line.",
    ja: "図では葉が輪に触れ、左右の葉が少しちがいます。ここでは輪の内側に白いすき間を残し、右の葉は左の葉を裏返した形にしています。図では実と茎が約2ずれていますが、ここではどちらも中心の線にそろえています。",
  },
  measured: "Frame 24, in units of the page. The ring's outer edge is 157.7 pixels from its centre and its inner edge 130.8, so a unit is 1.643 pixels and the ring is 16.4 wide, drawn as the package's 16.8. The fruit is a half circle of radius 32.5 about a point 24.5 above the centre, over two flanks of radius 61.5 that meet the calyx 25.5 to each side. The calyx's points are read at (0, -0.5) and (18.5, -6.5) with valleys at (9, -14.7). The stalk is 11 wide from 24 to 52 below the centre and 14 wide below its shoulders, cut at 73.5. The left leaf's tips are read at (-76.5, -4) and (-75.5, -28), its top tooth at (-51.5, 1) and its lower step at (-38.5, -59); they are drawn 1 to 5 units nearer the centre to leave the white inside the ring. The printed lines are 4 to 5 pixels wide and are drawn as white lines 2 wide.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, third row, third column from the right: 丸ニ葉つきなすび", ja: "右頁、三段目、右から三列目「丸ニ葉つきなすび」" }, read: "2026-12-22", measured: true },
  build: maruNiHaTsukiNasubiBuild,
});
