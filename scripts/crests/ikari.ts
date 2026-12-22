import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiHitotsuIkariBuild } from "./drawn/ikari.ts";
import { mitsuTsunaIkariBuild } from "./drawn/mitsu-tsuna-ikari.ts";
import { hitotsuTsunaIkariBuild } from "./drawn/hitotsu-tsuna-ikari.ts";
import { mitsuWariIkariBuild } from "./drawn/mitsu-wari-ikari.ts";
import { yotsuIkariBuild } from "./drawn/yotsu-ikari.ts";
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
    en: "Two pairs of curved flukes spread from the top of an upright shank with a round eye at its foot. A twisted rope rings the anchor. Its two ends cross at the foot, rise as a small loop and tie a bow at the eye: a round loop on each side and a turn hanging beneath, with one twisted strand of the rope rising to the right through the eye.",
    ja: "縦の柄の上から、弧を描く爪を左右一対ずつ上下二段に広げ、柄の下に丸い環をつけます。撚り綱で錨を丸く囲みます。綱の両端を下で交差させ、小さな輪にして上げ、環のところで結びます。環の左右に丸い輪を一つずつ、下に垂れる一巻きを置き、撚った綱を一本、環の中を右上がりに通します。",
  },
  measured: "With the rope ring's outer edge at 96 units the ring is about 6 wide; its 92-unit centreline and its twist are those of 三つ綱錨 (frame 7, right page, second row, fourth column from the right). The flukes reach 67 units to either side, the upper pair tipped 44 above the centre and the lower pair 21, and the shank is 14 wide. The eye is 29.5 below the centre, 16 in radius with an opening of 11.5. The printed bows are uneven: the left one about 47 wide and 36 high, the right one about 37 and 42, and the knot stands about 4 units left of the shank. They are drawn as one round loop of 17 units, mirrored 31.5 to either side, and the rope ends that cross at the foot are mirrored too. The turn beneath the eye, the short length at its lower right and the two plain strands at its left are placed as printed. Inside the eye the print shows one twisted strand rising to the right at about 38 degrees with short curved returns on its left: the strand is drawn at that lean through the middle of the opening, and the two returns as short arcs 7.5 from the eye's centre. The 5-unit spacing of its twist is chosen, not measured.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "right page, fourth row, fourth column from the right: 一ッつないかり", ja: "右頁、四段目、右から四列目「一ッつないかり」" }, read: "2026-12-22", measured: true },
  build: hitotsuTsunaIkariBuild,
});

export const mitsuWariIkari = defineCrest({
  id: "mitsu-wari-ikari",
  name: { en: "Three split anchors", ja: "三つ割り錨" },
  reading: "みつわりいかり",
  romaji: "mitsu wari ikari",
  frame: "none",
  motifs: [{ motif: "anchor", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッワリいかり", "三つ割り碇"],
  construction: {
    en: "Three anchors split down the shank turn round a ring made of their shanks. Each has a half-round eye on the ring. Two curved flukes rise from the ring a third of a turn on and sweep back towards the middle, with a pointed gap between them.",
    ja: "柄で縦に割った錨を三つ、柄を輪にして回します。それぞれ、輪の上に半円の環を置きます。輪を三分の一回ったところから、曲がった爪を二本、中へ向けて伸ばし、爪の間を先のとがった白で分けます。",
  },
  measured: "The cell's outer circle is about 296 pixels across. Its three eyes stand at 32, 145 and 263 degrees and are drawn a third of a turn apart from 27 degrees: each a half ring of radius 17 with an opening of 11.5, centred 89 units from the middle. The band along the rim is printed from nothing to about 9 units wide and is drawn 6 wide all the way round. The three pairs of flukes differ in the print by up to 10 units, so each edge is the mean of the three after turning them onto one another: the outer fluke's tip 38 units from the centre, the inner one's 15, and the gap between them closing 79 out. A white line 2 units wide parts the flukes from the rim and from the eye, where the print rules its rim line past them. The print also rules a slanting chord across the foot of each eye's opening, clearest in the bottom and upper-right eyes; the rim's smooth inner edge is drawn as that one boundary, so no second line is cut.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, first row, first column from the right: 三ッワリいかり", ja: "左頁、一段目、右から一列目「三ッワリいかり」" }, read: "2026-12-22", measured: true },
  build: mitsuWariIkariBuild,
});

export const yotsuIkari = defineCrest({
  id: "yotsu-ikari",
  name: { en: "Four anchors", ja: "四つ錨" },
  reading: "よついかり",
  romaji: "yotsu ikari",
  frame: "none",
  motifs: [{ motif: "anchor", count: 4, arrangement: "radial" }],
  families: [],
  aliases: ["四ッいかり", "四つ碇"],
  construction: {
    en: "Two large anchors stand at the top and bottom with their heads outwards, and two small ones lie at the left and right. The four shanks meet at a square block in the middle. Each large anchor has a notch in its head and two pairs of flukes: the outer pair runs round the rim and joins the other anchor's at the sides, and the inner pair ends in points that a thin line joins. Each small anchor has a pair of short horned flukes and a pair of long ones that curl round a round opening and touch the large anchors' shanks.",
    ja: "大きい錨を上下に二つ、頭を外へ向けて置き、小さい錨を左右に二つ寝かせます。四本の柄を真ん中の四角でつなぎます。大きい錨は頭に切れ込みがあり、爪が二対あります。外の爪は縁に沿って回り、横で向かいの錨の爪とつながります。内の爪は先がとがり、細い線で向かいの爪とつながります。小さい錨には、角のような短い爪が一対と、丸い抜きを巻いて大きい錨の柄に届く長い爪が一対あります。",
  },
  measured: "The cell's outline is about 296 pixels across and is drawn as a circle of 96 units with a notch 15 deep in each head; the print's notches are 17 deep at the top and 12 at the bottom. The print's four quarters differ by up to 6 units, so every edge is the mean of the four after mirroring them onto one another. The outer flukes are 5.5 wide at the sides. The gap between the two pairs of flukes is about 9 wide. The inner flukes end 7 units above and below the side axis, and the line that joins them is 2 wide, 70.6 units out. The round openings have a radius of 20 and are centred 14.6 and 23.6 units from the axes. The block is 24.4 units square, with a white line 2 wide round it. The print rules a second thin line inside each small anchor's horn: on its inner side in one quarter, its outer side in two and not at all in the fourth. It is drawn as one white line 2 wide through the middle of every horn. The dot printed at the centre is read as a layout mark and left out.",
  source: { ...SHINSEN_MONCHO, frame: 7, place: { en: "left page, second row, first column from the right: 四ッいかり", ja: "左頁、二段目、右から一列目「四ッいかり」" }, read: "2026-12-22", measured: true },
  build: yotsuIkariBuild,
});
