import { itsutsuSakuraIkariBuild } from "./drawn/itsutsu-sakura-ikari.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const itsutsuSakuraIkari = defineCrest({
  id: "itsutsu-sakura-ikari",
  name: { en: "Five anchors as a cherry blossom", ja: "五つ桜碇" },
  reading: "いつつさくらいかり",
  romaji: "itsutsu sakura ikari",
  frame: "none",
  motifs: [{ motif: "anchor", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ツ桜いかり", "五つ桜錨"],
  source: { ...cell(7, "left page, fourth row, first column from the right: 五ツ桜いかり", "左頁、四段目、右から一列目「五ツ桜いかり」"), read: "2026-12-23" },
  measured: "Read with the outermost points of the rim at 96 units. The five printed parts differ by up to 6 units, and one anchor drawn from their mean, alike on both sides, is turned by exact fifths. Neighbouring flukes meet on the line through each petal's notch in the print; here their tips stop 2 units apart. The disc in the middle is a true circle of 13.4 units with a white line 2 wide round it.",
  construction: {
    en: "Five anchors stand round a small disc with their heads outwards. Each shank spreads into two pairs of flukes: the outer pair runs along the rim and the inner pair bends back toward the middle. The tips of neighbouring anchors almost meet, and the white left between them makes the five notched petals of a cherry blossom, with one stamen in each.",
    ja: "小さな丸のまわりに、頭を外へ向けた碇を五つ並べます。柄の先から爪が二対ずつ広がり、外の爪は縁に沿い、内の爪は中心のほうへ曲がります。となり合う碇の爪の先は、ふれる寸前まで近づきます。碇の間に残る白が、先に切れ込みのある桜の花びら五枚になり、それぞれにしべを一本置きます。",
  },
  build: itsutsuSakuraIkariBuild,
});
