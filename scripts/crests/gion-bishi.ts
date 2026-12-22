import { SHINSEN_MONCHO } from "./books.ts";
import { gionMamoriBishiBuild } from "./drawn/gion-bishi.ts";
import { mitsuHanaMamoriBuild } from "./drawn/mitsu-hana-mamori.ts";
import { tateMamoriBuild } from "./drawn/tate-mamori.ts";
import { tsuruKuzushiGionMamoriBuild } from "./drawn/tsuru-kuzushi-gion-mamori.ts";
import { defineCrest } from "./util.ts";

export const gionMamoriBishi = defineCrest({
  id: "gion-mamori-bishi",
  name: { en: "Gion amulet in a lozenge", ja: "祇園守菱" },
  reading: "ぎおんまもりびし",
  romaji: "gion mamori bishi",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きおん守ひし", "ぎおん守ひし"],
  construction: {
    en: "Rule the sides of a broad lozenge and the crossbar through its middle. Place two crossed scrolls above the bar. Show the curled paper at their upper ends and the narrow threads of their tie at the crossing.",
    ja: "横長の菱と中央の横棒を引き、その上に巻物を二本交差させます。上端には巻いた紙が見えるようにし、交差する所には結び目の細い筋を入れます。",
  },
  measured: "The print shows a broad lozenge about 192 by 152, with an inner opening about 176 by 139 and a central bar about 7 thick. The two scrolls lean about 54 degrees from upright, with rounded ends about 9 in radius. Six small openings mark the tips of the lozenge. Three curved cuts mark the central tie, whose circle centres are set 5 units apart on one diagonal.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, first row, fourth column from the right: きおん守ひし", ja: "左頁、一段目、右から四列目「きおん守ひし」" }, read: "2026-11-27", measured: true },
  build: gionMamoriBishiBuild,
});

export const tsuruKuzushiGionMamori = defineCrest({
  id: "tsuru-kuzushi-gion-mamori",
  name: { en: "Gion amulet amid curling vines", ja: "蔓崩し祇園守" },
  reading: "つるくずしぎおんまもり",
  romaji: "tsuru kuzushi gion mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["つるくづしぎおんまもり"],
  construction: {
    en: "Strike the central ring and cross two equal paper scrolls over it. Curl the vine around the outside and strike the curved folds of the lobed leaf.",
    ja: "中央の輪を打ち、その上で同じ巻物を二本交差させます。外側の蔓を巻き、切れ込みのある葉に弧の筋を打ちます。",
  },
  measured: "The cell is about 315 pixels across. Its inner ring reaches about 88 pixels from the crossing, and the scrolls are roughly 27 pixels wide. The drawing uses equal scrolls across a 51-unit outer ring, with the deliberately different surrounding vine and leaf positions.",
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, third row, fourth column from the right: つるくづしぎおんまもり", ja: "左頁、三段目、右から四列目「つるくづしぎおんまもり」" }, read: "2026-11-27", measured: true },
  build: tsuruKuzushiGionMamoriBuild,
});

export const mitsuHanaMamori = defineCrest({
  id: "mitsu-hana-mamori",
  name: { en: "Three-flower amulet", ja: "三つ花守り" },
  reading: "みつはなまもり",
  romaji: "mitsu hana mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッ花まもり"],
  construction: {
    en: "Strike the ring about the middle and cross two flat scrolls over it at half a right angle, the one that rises to the right on top. Carry the hooked band over the top from the upper scroll's end to a pointed tail, with a thin crescent under it. Bring the ribbon down the right side, set the band with its round head on the left, and spread the leaf below with its veins and scalloped edge.",
    ja: "中心に輪を打ち、その上に平たい巻物を二本、斜め45度に交差させます。右上がりの巻物を上にします。上の巻物の端から、かぎ形の帯を上に回して先をとがらせ、その下に細い三日月を置きます。右にはリボンを下ろし、左には丸い頭のある帯を置き、下には筋と波形の縁のある葉を広げます。",
  },
  measured: "The cell is an outline drawing about 320 pixels across. The ring lies between 45 and 63 from the middle. Each scroll is 20 wide and reaches 67.5 each way. The hooked band reaches 96 at the top and its tail ends 143 degrees round. The head of the left band is 25 across. The leaf's wings end 219.5 degrees round on the left and 80.5 right and 25 below the middle on the right. Every white line, beside a piece, over it or inside the leaf, is 2.5 wide: the width the published Gion amulet (祇園守) uses.",
  note: {
    en: "Each piece is ink and a white line parts it from the piece it lies beside or over. The ring and the scrolls are set about the middle, where the print has them a unit or two off. The lower edge of the leaf, which the print carries to about 101 at its lower corners, is drawn in to the layout circle. The short stroke under the tail of the hooked band is drawn as a small second point, and the two curls on the leaf's edge are plain round cuts.",
    ja: "それぞれの部分を墨にし、となりや上に重なる部分とのあいだは白い線で分けました。図では輪と巻物が中心から1、2ずれていますが、ここでは中心に置きました。葉の下の縁は、図では左右の下で約101まで出ていますが、割り付けの円の中に収めました。かぎ形の帯の先の下にある短い線は、小さな二つ目のとがりにし、葉の縁の二つの巻きは丸い切り込みにしました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 31, place: { en: "left page, fourth row, third column from the right: 三ッ花まもり", ja: "左頁、四段目、右から三列目「三ッ花まもり」" }, read: "2026-12-22", measured: true },
  build: mitsuHanaMamoriBuild,
});

export const tateMamori = defineCrest({
  id: "tate-mamori",
  name: { en: "Upright amulet", ja: "たてまもり" },
  reading: "たてまもり",
  romaji: "tate mamori",
  frame: "none",
  motifs: [{ motif: "gion-amulet", count: 1, arrangement: "single" }],
  families: [],
  construction: {
    en: "Stand two equal scrolls upright on their spindles and lay the band across them, with a four-eyed lozenge on each scroll and an oval between them. Strike the thin flattened ring behind them from two side arcs and a flatter arc above and below. Carry the hooked band with its forked tail over the top, curl the left band round to its head, spread the scalloped leaf from the band's right end, and bring the stem down to its two pointed lobes.",
    ja: "同じ形の巻物を二本、軸ごと縦に立て、その上に帯を横に渡します。帯には巻物ごとに四つ目の菱を、あいだに楕円を入れます。うしろの細くて横長の輪は、左右の弧と、上下のゆるい弧で打ちます。先が二つに分かれたかぎ形の帯を上に回し、左の帯を丸い頭まで巻き、帯の右の端から波形の縁の葉を広げ、茎を下へ伸ばし、先をとがった二つの裂片に分けます。",
  },
  measured: "The cell is an outline drawing about 305 pixels across that fills its square to the corners, so its units are taken at 0.93 on the page. In the cell's units the scrolls are 19.5 wide with their middles 49 apart, the band is 25 high and 113.5 long, and the ring is 104 wide and 88 high. The hooked band reaches 96 above the middle and the left band 96 to the left. Every white line is 2.5 wide on the page, the width of the published Gion amulet's white lines (2.69 in the cell's units). The thin ring and the cord are 2.4 in the cell's units, chosen for this drawing from the cell's single printed line.",
  note: {
    en: "Each piece is ink and a white line parts it from the piece it lies beside or over. The ring, which the print draws with one line, is a thin ink line: the upper line between the scrolls is the ring's own upper arc, and the lower one is a short cord that starts free on the left. The two scrolls, which the print draws 17 and 22 wide and 3 apart in height, are made alike. Where the band crosses a scroll the square is left white with the lozenge in ink. The ring's line across the band's right end is a white line, the two curls on the leaf's edge are round cuts that open at the edge, the opening where the two lobes part is left white, and the right lobe's tip joins the leaf's. Each scroll's rolled end is a white line round a pointed oval, the small curl inside the band's oval is a short straight line with a round end, and the left side of the ring is drawn a few units inside the print's.",
    ja: "それぞれの部分を墨にし、となりや上に重なる部分とのあいだは白い線で分けました。輪は、図では一本の線なので、細い墨の線にしました。巻物のあいだの上の線は輪の上の弧で、下の線は左の端がどこにもつながっていない短い紐です。図では二本の巻物の幅が17と22、高さも3違いますが、同じ形にそろえました。帯が巻物に重なる四角は白く残し、菱を墨にしました。帯の右の端を横切る輪の線は白い線にし、葉の縁の二つの巻きは縁まで開いた丸い切りこみにしました。下の二つの裂片の分かれ目は白く抜き、右の裂片の先は大きい葉の先につなげました。巻物の巻いた端は、先のとがった楕円を白い線で囲み、帯の楕円の中の小さな巻きは、先の丸い短いまっすぐな線にしました。輪の左側は図より少し内側になっています。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "right page, first row, first column from the right: たてまもり", ja: "右頁、一段目、右から一列目「たてまもり」" }, read: "2026-12-22", measured: true },
  build: tateMamoriBuild,
});
