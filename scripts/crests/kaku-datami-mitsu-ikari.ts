import { kakuDatamiMitsuIkariBuild } from "./drawn/kaku-datami-mitsu-ikari.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const kakuDatamiMitsuIkari = defineCrest({
  id: "kaku-datami-mitsu-ikari",
  name: { en: "Three folded anchors", ja: "角畳み三つ碇" },
  reading: "かくだたみみついかり",
  romaji: "kaku datami mitsu ikari",
  frame: "none",
  motifs: [{ motif: "anchor", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["かくだゝみ三ツいかり", "角畳み三つ錨"],
  source: { ...cell(7, "left page, third row, first column from the right: かくだゝみ三ツいかり", "左頁、三段目、右から一列目「かくだゝみ三ツいかり」"), read: "2026-12-23" },
  measured: "Read with the outermost points of the rim at 96 units. The three printed parts differ by up to 7 units, and one anchor drawn from their mean, alike on both sides, is turned by exact thirds. Neighbouring flukes meet on the line through each notch in the print; here their tips stop 2 units apart. The disc in the middle is a true circle of 13.6 units with a white line 2 wide round it.",
  construction: {
    en: "Three anchors stand round a small disc with their heads outwards. Each thick shank spreads into two pairs of flukes: the outer pair runs along the rim and the inner pair bends back toward the middle, and the tips of neighbouring anchors almost meet. In each white field between two shanks stands a small stamen with a pointed cap.",
    ja: "小さな丸のまわりに、頭を外へ向けた碇を三つ並べます。太い柄の先から爪が二対ずつ広がり、外の爪は縁に沿い、内の爪は中心のほうへ曲がります。となり合う碇の爪の先は、ふれる寸前まで近づきます。柄と柄の間に残る白の中に、頭がとがって左右に開いた小さなしべを一本ずつ置きます。",
  },
  build: kakuDatamiMitsuIkariBuild,
});
