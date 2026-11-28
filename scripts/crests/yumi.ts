import { SHINSEN_MONCHO } from "./books.ts";
import { chigaiYumiBuild, itsutsuYumiBuild } from "./drawn/yumi.ts";
import { defineCrest } from "./util.ts";

export const itsutsuYumi = defineCrest({
  id: "itsutsu-yumi",
  name: { en: "Five bows", ja: "五つ弓" },
  reading: "いつつゆみ",
  romaji: "itsutsu yumi",
  frame: "none",
  motifs: [{ motif: "bow", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッゆみ"],
  construction: {
    en: "Five small bow silhouettes meet at one point. Each curves to the same side of its straight edge.",
    ja: "小さな弓を五つ、中央の一点で合わせます。弓の曲がりをそれぞれ同じ向きにそろえます。",
  },
  measured: "The print sets one bow upright and four around it. Their straight edges radiate from a shared centre, with two white marks along the darker side.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, second row, first column from the right: 五ッゆみ", ja: "右頁、二段目、右から一列目「五ッゆみ」" }, read: "2026-11-26", measured: true },
  build: itsutsuYumiBuild,
});

export const chigaiYumi = defineCrest({
  id: "chigai-yumi",
  name: { en: "Crossed bows", ja: "違い弓" },
  reading: "ちがいゆみ",
  romaji: "chigai yumi",
  frame: "none",
  motifs: [{ motif: "bow", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひ弓"],
  construction: {
    en: "Two strung bows cross, mirror images of each other, the one from the upper left in front. Each stave is a broad band, level at its upper tip, running straight down through the crossing and hooked straight down at its lower tip, both tips cut blunt; the string is a straight line.",
    ja: "弦を張った弓を二張り、左右対称に交差させ、左上からの弓を手前にします。どちらの弓も幅のある帯で、上の端は水平に出て、交差のところはまっすぐ下り、下の端はまっすぐ下へ折れ、両端は切り落とした形です。弦はまっすぐな線です。",
  },
  measured: "The book's bows, in its pixels from the middle of the crossing, for the front one: its stave between the outer edges of its two lines, the upper edge from the tip at (-125, 113) level through (-70, 110), straight down through the crossing from (-30, 80) to (80, -16), round the hook through (102, -36) to (109, -75), straight down to the lower tip at (109, -109); the lower edge back from (97, -109) through (90, -70) to (74, -45), straight up to (-30, 45.5), and through (-80, 84.5) to (-112, 92), about 25 across; the string 7 wide, the book's line weight, from (-123, 111) to (103, -104). The back bow is its mirror image (the book's tips agree to about 8). The book's bindings, groups of short bars near each end, are left out.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "right page, first row, first column from the right: ちがひ弓", ja: "右頁、一段目、右から一列目「ちがひ弓」" }, read: "2026-11-28", measured: true },
  build: chigaiYumiBuild,
});
