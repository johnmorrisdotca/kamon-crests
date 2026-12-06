import { SHINSEN_MONCHO } from "./books.ts";
import { KURUSU, MITSU_KURUSU, kurusuBishiBuild, ringedKurusuBuild } from "./drawn/kurusu-bishi.ts";
import { defineCrest } from "./util.ts";

export const kurusuBishi = defineCrest({
  id: "kurusu-bishi",
  name: { en: "Floral cross in a lozenge", ja: "クルス菱" },
  reading: "くるすびし",
  romaji: "kurusu bishi",
  frame: "none",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }, { motif: "diamond", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["くるすひし"],
  construction: {
    en: "A lozenge has a three-lobed cap outside each corner. A floral cross fills the middle, with flared leaves between its four arms and a round centre.",
    ja: "菱の四つの角の外に、三つのふくらみのある飾りを置きます。内側には花形の十字を収め、四本の腕の間に広がる葉を置き、中心を丸くします。",
  },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "left page, fourth row, first column from the right: くるすひし", ja: "左頁、四段目、右から一列目「くるすひし」" }, read: "2026-11-27", measured: true },
  measured: "The lozenge and the two cap profiles take their widths and heights from the cell, with the lateral caps reaching farther than the upright pair. The four flared leaves and the round centre repeat the quarters of the printed cross. The lozenge is set square to its axes.",
  build: kurusuBishiBuild,
});

export const kurusu = defineCrest({
  id: "kurusu",
  name: { en: "Floral cross in a ring", ja: "クルス" },
  reading: "くるす",
  romaji: "kurusu",
  frame: "ring-thin",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "A thin ring with a crowned cap standing out from it on each of the four arms. Inside, four arms flare from a round hub to the ring, each between two mirrored arcs of one large circle. Between them stand four broad petals with stepped, notched ends; each petal's sides are the arms' circles struck a little smaller, so a white line of even width parts petal from arm, and a white lens runs down the petal from the hub.",
    ja: "細い輪の外に、四本の腕の先ごとに冠の形の飾りを立てます。内側には、丸い芯から輪まで、大きな円の弧を左右対称に二本ずつ使って、先へ行くほど広がる腕を四本伸ばします。その間に、先が段になって切れ込んだ幅広い花びらを四枚置きます。花びらの両わきは、腕と同じ円を少し小さくして描きます。そのため、腕との間に同じ幅の白い線が残ります。花びらの中には、芯のそばから先へ向かって、白いレンズ形を入れます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "left page, third row, first column from the right: くるす (measured, and drawn with compass and ruler)", ja: "左頁、三段目、右から一列目「くるす」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-07", measured: true },
  measured: "Measured from the book's cell, in its pixels, about the hub (1.77 pixels to one of the package's units). The ring's two printed lines stand 129 and 115 out and the caps reach about 165. Each arm's edge stands 5, 6, 8, 11.5 and 17 off its axis at 30, 55, 70, 85 and 106 out, which one circle passes within half a pixel: drawn as the circle 131 in radius about a centre 134 to the side and 18 out, and its mirror. Each petal stands clear of the arms beside it by a white line, its end running in from a corner about 96 out through a shoulder and a notch to a tip about 111 out on its middle; a white lens runs down it from near the hub. On the 96 of the layout circle the drawing takes the ring 73.4 out and 7.7 wide, the hub 11, the white beside each arm 5, the petal tip 63 and the caps 93. The hub, printed as a small circle with a dot, is read as a black disc, and the short printed lines beside it as the white lens in each petal. Each cap is read as two side points, two shoulders and a round dome between them. The ring is the cell's thin ring, not the package's 丸 ring (rule 6), because it is part of the cross and the caps stand outside it. The four quarters are drawn alike, where the print's side caps reach a little farther and lean, and its arms and petals differ by a few pixels.",
  build: (c) => ringedKurusuBuild(c, KURUSU, 4),
});

export const mitsuKurusu = defineCrest({
  id: "mitsu-kurusu",
  name: { en: "Three-armed floral cross in a ring", ja: "三つクルス" },
  reading: "みつくるす",
  romaji: "mitsu kurusu",
  frame: "ring-thin",
  motifs: [{ motif: "cross", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["三ッくるす"],
  construction: {
    en: "Built as クルス, with three arms. A ring with a crowned cap standing out from it on each arm. Inside, three arms flare from a round hub to the ring, each between two mirrored arcs of one large circle. Between them stand three broad petals with stepped, notched ends and a point on their middle; each petal's sides are the arms' circles struck a little smaller, so a white line of even width parts petal from arm, and a white lens runs down each petal from near the hub.",
    ja: "クルスと同じ作り方で、腕を三本にしたものです。輪の外に、腕の先ごとに冠の形の飾りを立てます。内側には、丸い芯から輪まで、大きな円の弧を左右対称に二本ずつ使って、先へ行くほど広がる腕を三本伸ばします。その間に、先が段になって切れ込み、まん中がとがった幅広い花びらを三枚置きます。花びらの両わきは、腕と同じ円を少し小さくして描きます。そのため、腕との間に同じ幅の白い線が残ります。花びらの中には、芯のそばから先へ向かって、白いレンズ形を入れます。",
  },
  source: { ...SHINSEN_MONCHO, frame: 28, place: { en: "left page, second row, first column from the right: 三ッくるす (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から一列目「三ッくるす」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-12-07", measured: true },
  measured: "Measured from the book's cell, in its pixels, about the ring's centre, which the hub shares (1.77 pixels to one of the package's units, as クルス). The ring's two printed lines stand 130 and 112 out, so the ring is drawn black from 63.2 to 73.4, and the hub is 23 in radius (13). Each petal's end runs from a corner about 100 out, 51 degrees off its middle, in to a notch about 86 out at 27 degrees, out to a shoulder about 96 out at 20 degrees, and to a point about 110 out on its middle (56.4, 48.3, 54.2 and 61, the point kept inside the ring's white). A white lens runs down each petal from 13 to 34 units, where the print's runs from about 23 to 60 pixels. The arms and the white beside them are クルス's. Each cap is read from the top one: side points about 57 across the cap's middle and 148 out, flat shoulders about 151 out, and a round dome between them about 35 across rising to 166 out, on a foot about 35 across at the ring (points at 32 across and 83.4 out, shoulders 10 across and 85.5 out, the dome's top 93.6, the foot 20 across). The three places are made alike: the print's two lower caps reach about 8 pixels farther than the top one and lean outwards, and its three petals differ by up to about 4 pixels. The ring is the cell's ring, part of the cross with the caps outside it, not the package's 丸 ring (rule 6).",
  build: (c) => ringedKurusuBuild(c, MITSU_KURUSU, 3),
});
