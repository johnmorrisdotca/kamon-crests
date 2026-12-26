import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { fusenHoBuild } from "./drawn/fusen-ho.ts";
import { kasumiNiHoBuild } from "./drawn/kasumi-ni-ho.ts";
import { mitsuHoNoMaruBuild } from "./drawn/mitsu-ho-no-maru.ts";
import { hitotsuHoNoMaruBuild } from "./drawn/hitotsu-ho-no-maru.ts";
import { dakiHoNoMaruBuild, futatsuHoTomoeBuild, itsutsuYoseHoBuild, maruNiHoBuild } from "./drawn/ho.ts";
import { maruNiMitsuHoBuild } from "./drawn/maru-ni-mitsu-ho.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";
import { itowaNiHobishiBuild } from "./drawn/itowa-ni-hobishi.ts";

export const maruNiHo = defineCrest({
  id: "maru-ni-ho",
  name: { en: "Sail in a circle", ja: "丸に帆" },
  reading: "まるにほ",
  romaji: "maru ni ho",
  frame: "ring-medium",
  motifs: [{ motif: "sail", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["帆"],
  construction: {
    en: "A sail hangs from a horizontal yard. Two curved seams follow the billowing cloth, and ruled lines join the yard to the top of the mast.",
    ja: "水平な帆桁から帆を垂らします。ふくらむ布に沿って弧を描く縫い目を二本入れ、帆桁と帆柱の上端を直線で結びます。",
  },
  measured: "The printed yard spans about three fifths of the outer ring. The drawn yard is narrower. The tip of the sail sweeps right, with two curved seams down its face. The frame takes the standard catalogue ring.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, fourth row, first column from the right: 丸に帆", ja: "左頁、四段目、右から一列目「丸に帆」" }, read: "2026-11-26", measured: true },
  build: maruNiHoBuild,
});

export const itsutsuYoseHo = defineCrest({
  id: "itsutsu-yose-ho",
  name: { en: "Five sails gathered at the centre", ja: "五つ寄せ帆" },
  reading: "いつつよせほ",
  romaji: "itsutsu yose ho",
  frame: "none",
  motifs: [{ motif: "sail", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッよせ帆"],
  construction: {
    en: "Five curved sails lead to one point, each with a short yard and mast at the outside.",
    ja: "弧を描く五枚の帆を一点へ寄せ、外側にそれぞれ短い帆桁と帆柱を置きます。",
  },
  measured: "The five corners of cloth meet near the centre in the cell. The outside assembly of each sail occupies about one fifth of the circle. The turns have been set to equal angles.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, third row, second column from the right: 五ッよせ帆", ja: "左頁、三段目、右から二列目「五ッよせ帆」" }, read: "2026-11-26", measured: true },
  build: itsutsuYoseHoBuild,
});

export const futatsuHoTomoe = defineCrest({
  id: "futatsu-ho-tomoe",
  name: { en: "Two turning sails", ja: "二つ帆巴" },
  reading: "ふたつほともえ",
  romaji: "futatsu ho tomoe",
  frame: "none",
  motifs: [{ motif: "sail", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["二ッ帆ともゑ"],
  source: cell(10, "left page, first row, second column from the right: 二ッ帆ともゑ", "左頁、一段目、右から二列目「二ッ帆ともゑ」"),
  measured: "Two opposing sails follow a round outline about 310 pixels across. Each yard reaches from a little past the centre to the edge, with a smaller crosspiece and triangular rigging above it. Two narrow seams curve across the billowing cloth. The drawing sets the pair half a turn apart and makes the spar widths regular.",
  construction: {
    en: "Set two curved sails half a turn apart, with two narrow seams through each sweep. Rule the horizontal yards, short masts and slanted stays inside the open ends.",
    ja: "弧を描く二枚の帆を半回転ずらして置き、それぞれに曲がる細いすき間を二本残します。空いたところに水平な帆桁、短い帆柱、斜めの支えを引きます。",
  },
  build: futatsuHoTomoeBuild,
});

export const dakiHoNoMaru = defineCrest({
  id: "daki-ho-no-maru",
  name: { en: "Facing sails in a round", ja: "抱き帆の丸" },
  reading: "だきほのまる",
  romaji: "daki ho no maru",
  frame: "none",
  motifs: [{ motif: "sail", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき帆の丸"],
  construction: {
    en: "Rule two mirror-image yards which meet halfway up the sails. Strike the curved sides and two seams on each cloth, meeting at the lower tip. The masts and their ties rise from the joined yards.",
    ja: "二本の帆桁を左右対称に引き、中央で合わせます。左右の帆の輪郭と二本ずつの縫い目を弧で描き、下端で合わせます。帆桁の上に帆柱と支えの直線を引きます。",
  },
  measured: "The outside edge follows the arc of a round crest. Both free sides meet at the bottom. At the middle height the two seam arcs are about 70 and 46 units left of the centre. The circles measured from the cell round to radii 92 and 108 on the working layout. The paired yards are about 6 units thick. The two oblique yards share their inner end; the slanted mast caps make a shallow angle above it.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, second row, second column from the right: だき帆の丸", ja: "左頁、二段目、右から二列目「だき帆の丸」" }, read: "2026-11-27", measured: true },
  build: dakiHoNoMaruBuild,
});

export const maruNiMitsuHo = defineCrest({
  id: "maru-ni-mitsu-ho",
  name: { en: "Three sails in a ring", ja: "丸に三つ帆" },
  reading: "まるにみつほ",
  romaji: "maru ni mitsu ho",
  frame: "ring-medium",
  motifs: [{ motif: "sail", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["丸に三ッ帆"],
  construction: {
    en: "Strike a ring. Hang three sails from yards near it, a third of a turn apart, each cloth narrowing to the centre where the three meet, its sides bowing the same way round, with two seams down it to the centre. Stand a post and a crossbar on each yard.",
    ja: "輪を打ちます。輪の近くに帆桁を三本、三分の一回りずつずらして置き、それぞれから帆を垂らします。帆は真ん中へ細くなって三枚がそこで合い、両側は同じ向きに反り、縫い目が二本真ん中へ下ります。帆桁の上に短い柱と横木を立てます。",
  },
  measured: "The book's cell, in its pixels from the ring's centre: the ring from 126 to 151 out; each yard 9 deep at 89.5 out, from 67 to one side to 69 to the other, with a post 10 wide and a crossbar 13 deep and 64 long over it, its top at 119 out; the cloth from 48 and 41 along the yard to the centre, one side bowing out through 31 across at 31 out, the other in through 17 across at 56 out. The book's lower right sail stands about 10 degrees short of a third of a turn from the top one; here the three are even.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, fourth row, second column from the right: 丸に三ッ帆", ja: "左頁、四段目、右から二列目「丸に三ッ帆」" }, read: "2026-11-28", measured: true },
  build: maruNiMitsuHoBuild,
});

export const itowaNiHobishi = defineCrest({
  id: "itowa-ni-hobishi",
  name: { en: "Two sails in a thread ring", ja: "糸輪に帆菱" },
  reading: "いとわにほびし",
  romaji: "itowa ni hobishi",
  frame: "ring-thread",
  motifs: [{ motif: "sail", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["糸ワニ帆ひし"],
  construction: {
    en: "Strike a thread ring and a round inside it. Rule two yards level across the middle. Fill the round with two sails, one swelling over the top from the right yard to the left and the other under the bottom from the left yard to the right, each with three seams struck from yard to yard. Stand a post and crossbar on each yard in the hollow between the sails, over the left one and under the right one.",
    ja: "糸輪を打ち、その内側に円を打ちます。真ん中に帆桁を二本、水平に引きます。円の中を二枚の帆で満たし、一枚は右の帆桁から上を回って左の帆桁へ、もう一枚は左の帆桁から下を回って右の帆桁へふくらませ、どちらにも帆桁から帆桁へ縫い目を三本打ちます。帆の間のすき間に、左の帆桁の上と右の帆桁の下へ、短い柱と横木を立てます。",
  },
  measured: "The book's cell, in its pixels from the round's centre: the thread ring about 152.5 out and the round to 139; the left yard from 3.4 to 12 up and out to 10 left, the right one from 7.7 to 16.3 up and out to 8.6 right; the upper sail's seams over the top at 113.5, 90.6 and 70.6 and its inner edge at 57; the lower sail's seams under the bottom at 98, 72.3 and 49.4 and its inner edge at 31. The book's thread ring stands about 10 off the round's centre and is drawn round it here; the book's line just inside the round under the lower sail is left out.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, third row, first column from the right: 糸ワニ帆ひし", ja: "左頁、三段目、右から一列目「糸ワニ帆ひし」" }, read: "2026-11-28", measured: true },
  build: itowaNiHobishiBuild,
});

export const hitotsuHoNoMaru = defineCrest({
  id: "hitotsu-ho-no-maru",
  name: { en: "Single sail circle", ja: "一つ帆の丸" },
  reading: "ひとつほのまる",
  romaji: "hitotsu ho no maru",
  frame: "none",
  motifs: [{ motif: "sail", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["一ツ帆丸"],
  source: { ...MEIJI_MONCHO, frame: 11, place: { en: "right page, first row, third column from the right: 一ツ帆丸", ja: "右頁、一段目、右から三列目「一ツ帆丸」" }, read: "2026-12-26", measured: true },
  measured: "With the circle 96 in radius, the yard is 136 long and 8 thick, 24 above the middle. The upper bar is 50 long and the post about 10 wide. The two seams lie about 8 apart above the bar and 28 apart below the yard. The inner curl and its three slanting cuts follow the print. The outline is made round and the bars are level.",
  construction: {
    en: "One sail curls round to make a circle. A long yard stretches from the left edge to the curl on the right. A short bar above it rests on a post with two sloping stays. Two seams sweep round the sail, and short diagonal lines mark the curled tip.",
    ja: "一枚の帆を巻いて円にします。長い帆桁は左の縁から右の巻き目まで伸びます。上の短い横木を柱と斜めの綱二本で支えます。帆には縫い目を二本通し、巻いた先に短い斜めの筋を入れます。",
  },
  build: hitotsuHoNoMaruBuild,
});

export const mitsuHoNoMaru = defineCrest({
  id: "mitsu-ho-no-maru",
  name: { en: "Three-sail circle", ja: "三つ帆の丸" },
  reading: "みつほのまる",
  romaji: "mitsu ho no maru",
  frame: "none",
  motifs: [{ motif: "sail", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツ帆丸"],
  source: { ...MEIJI_MONCHO, frame: 11, place: { en: "right page, first row, fifth column from the right: 三ツ帆丸", ja: "右頁、一段目、右から五列目「三ツ帆丸」" }, read: "2026-12-26", measured: true },
  measured: "The circle is about 306 pixels across. The three yards are about 119 to 122 degrees apart, each 6 to 8 units wide at radius 96. The crossbars are 25 to 29 long. The sails are turned by exact thirds with equal yards and stays. Each inner edge turns in to the next yard, with two seams rising almost to the rim. The broken lines on the left are completed from the right-hand sail.",
  construction: {
    en: "Three sails turn round the centre of a circle. Their yards meet at the centre and run out to the rim. Each yard has a short crossbar, a post and two stays on one side. Two curved seams on each sail sweep towards the next yard.",
    ja: "三枚の帆を円の中心のまわりに並べます。三本の帆桁は中心で合わさり、縁まで伸びます。どの帆桁にも片側に短い横木と柱、二本の綱がつきます。帆には弧を描く縫い目を二本ずつ入れ、次の帆桁まで伸ばします。",
  },
  build: mitsuHoNoMaruBuild,
});

export const kasumiNiHo = defineCrest({
  id: "kasumi-ni-ho",
  name: { en: "Sail above mist", ja: "霞に帆" },
  reading: "かすみにほ",
  romaji: "kasumi ni ho",
  frame: "none",
  motifs: [{ motif: "sail", count: 1, arrangement: "single" }, { motif: "cloud", count: 1, arrangement: "stacked" }],
  families: [],
  aliases: ["かすみに帆"],
  source: { ...MEIJI_MONCHO, frame: 11, place: { en: "right page, second row, second column from the right: かすみに帆", ja: "右頁、二段目、右から二列目「かすみに帆」" }, read: "2026-12-26", measured: true },
  measured: "The yard is about 225 pixels wide and the cloth about 176 wide by 100 high. The mark is about 55 across and the two pairs of seams are mirrored about it. The mist has thirteen lines about 9 pixels apart, with different ends. The slight upward slope of the yard is removed. The central dot is read as the compass point of the round mark.",
  construction: {
    en: "A sail with a round white mark rises above thirteen lines of mist. Two curved seams run down each side of the mark. The yard extends past the sail at both ends. A short post carries a second bar above it.",
    ja: "白い丸のある帆を、十三本の霞の筋の上に立てます。丸の左右に弧を描く縫い目を二本ずつ通します。帆桁は帆の両側に突き出ます。短い柱で上の横木を支えます。",
  },
  build: kasumiNiHoBuild,
});

export const fusenHo = defineCrest({
  id: "fusen-ho",
  name: { en: "Floating-line sail", ja: "浮線帆" },
  reading: "ふせんほ",
  romaji: "fusen ho",
  frame: "none",
  motifs: [{ motif: "sail", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふせん帆"],
  source: { ...MEIJI_MONCHO, frame: 11, place: { en: "right page, second row, third column from the right: ふせん帆", ja: "右頁、二段目、右から三列目「ふせん帆」" }, read: "2026-12-26", measured: true },
  measured: "At radius 96 the yard is 106 long and 7 thick, about 17 below the middle. The two seams at its foot, the two side bands and the tips of the arch are mirrored, averaging the two printed sides. The arch is 10 wide, its tip 5 below the rim. The bars above the crossbar are 8 wide and 22 high. The outer line is a rim 2 wide, and the gaps between the side bands and the sail are left open. The side bands meet the arch at one white line on each side. Both arch tips reach the yard, with a narrow gap beside each curved upright.",
  construction: {
    en: "A sail hangs from a yard across the lower half of a circle. Two seams run down to the foot of the sail. A short post and two stays support the crossbar above the yard. Two upright bars stand under a pointed arch. One curved band sweeps down on each side.",
    ja: "円の下半分に帆桁を横に渡して帆を下げます。縫い目を二本、帆の下端まで通します。短い柱と二本の綱で帆桁の上の横木を支えます。先のとがった弧の下に縦の棒を二本置きます。左右に曲がった帯を一本ずつ垂らします。",
  },
  build: fusenHoBuild,
});
