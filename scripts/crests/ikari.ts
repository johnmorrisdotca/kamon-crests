import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiHitotsuIkariBuild } from "./drawn/ikari.ts";
import { mitsuTsunaIkariBuild } from "./drawn/mitsu-tsuna-ikari.ts";
import { hitotsuTsunaIkariBuild } from "./drawn/hitotsu-tsuna-ikari.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiHitotsuIkari = defineCrest({
  id: "chuwa-ni-hitotsu-ikari",
  name: { en: "Anchor in a ring", ja: "中輪に一つ錨" },
  reading: "ちゅうわにひとついかり",
  romaji: "chūwa ni hitotsu ikari",
  frame: "ring-thin",
  motifs: [{ motif: "anchor", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワニ一ッいかり", "中輪に一つ碇"],
  construction: {
    en: "Two pairs of curved flukes spread from the top of an upright shank. An open round eye sits below them, and a thin ring encloses the anchor.",
    ja: "縦の柄の上部から、弧を描く爪を左右一対ずつ上下二段に広げます。柄の下端に白く抜いた丸い環をつけ、錨を細い輪で囲みます。",
  },
  measured: "With the ring radius set to 96, the print's upper and lower flukes reach about 68 and 73 units sideways. The upper pair uses arcs of radius 45 and 47.5, with right-hand centres near (37, 2) and (53, -10). The lower pair uses radii 39 and 51 at (38, -22) and (44, -47). The stem is about 14 units wide, and the eye is about 55 below the centre, with radii 17.5 and 9.5. The printed ring is about 6 units thick, so the catalogue's thin ring is used. The two pairs and the eye are aligned on one upright.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "right page, third row, fourth column from the right: 中ワニ一ッいかり", ja: "右頁、三段目、右から四列目「中ワニ一ッいかり」" }, read: "2026-11-27", measured: true },
  build: chuwaNiHitotsuIkariBuild,
});

export const mitsuTsunaIkari = defineCrest({
  id: "mitsu-tsuna-ikari",
  name: { en: "Three anchors with rope", ja: "三つ綱錨" },
  reading: "みつつないかり",
  romaji: "mitsu tsuna ikari",
  frame: "none",
  motifs: [{ motif: "anchor", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッつないかり"],
  construction: {
    en: "Turn three identical anchors around the twisted rope. Their eyes attach to the rope and the paired hooked flukes leave open paper between the anchors.",
    ja: "撚り綱に環をつけ、同じ錨を三つ回して並べます。曲がる爪を二対ずつ置き、錨の間に白を残します。",
  },
  measured: "The labelled rope circle is about 304 pixels across, with three eyes set along its inside edge. The working rope has a 92-unit centreline radius and 84 identical cuts. The three eyes and anchors take exact one-third turns.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "right page, second row, fourth column from the right: 三ッつないかり", ja: "右頁、二段目、右から四列目「三ッつないかり」" }, read: "2026-11-28", measured: true },
  build: mitsuTsunaIkariBuild,
});

export const hitotsuTsunaIkari = defineCrest({
  id: "hitotsu-tsuna-ikari",
  name: { en: "Anchor tied with rope", ja: "一つ綱錨" },
  reading: "ひとつつないかり",
  romaji: "hitotsu tsuna ikari",
  frame: "none",
  motifs: [{ motif: "anchor", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ッつないかり", "一つ綱碇"],
  construction: {
    en: "Two pairs of curved flukes spread from the top of an upright shank with a round eye at its foot. A twisted rope rings the anchor. Its two ends cross at the foot, rise as a small loop and tie a bow at the eye: a round loop on each side and a turn hanging beneath, with the rope passing through the eye.",
    ja: "縦の柄の上から、弧を描く爪を左右一対ずつ上下二段に広げ、柄の下に丸い環をつけます。撚り綱で錨を丸く囲みます。綱の両端を下で交差させ、小さな輪にして上げ、環のところで結びます。環の左右に丸い輪を一つずつ、下に垂れる一巻きを置き、綱を環に通します。",
  },
  measured: "With the rope ring's outer edge at 96 units the ring is about 6 wide. The flukes reach 67 units to either side, the upper pair tipped 44 above the centre and the lower pair 21, and the shank is 14 wide. The eye is 29.5 below the centre, 16 in radius with an opening of 11.5. The printed bows are uneven: the left one about 47 wide and 36 high, the right one about 37 and 42, and the knot stands about 4 units left of the shank. They are drawn as one round loop of 17 units, mirrored 31.5 to either side, and the rope ends that cross at the foot are mirrored too. The turn beneath the eye, the short length at its lower right and the two plain strands at its left are placed as printed.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "right page, fourth row, fourth column from the right: 一ッつないかり", ja: "右頁、四段目、右から四列目「一ッつないかり」" }, read: "2026-12-22", measured: true },
  build: hitotsuTsunaIkariBuild,
});
