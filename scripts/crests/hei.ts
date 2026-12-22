import { SHINSEN_MONCHO } from "./books.ts";
import { ipponHeiBuild } from "./drawn/ippon-hei.ts";
import { warikakeIpponHeiBuild } from "./drawn/warikake-ippon-hei.ts";
import { defineCrest } from "./util.ts";

export const ipponHei = defineCrest({
  id: "ippon-hei",
  name: { en: "Single gohei wand", ja: "一本幣" },
  reading: "いっぽんへい",
  romaji: "ippon hei",
  frame: "none",
  motifs: [{ motif: "hei", count: 1, arrangement: "single" }],
  families: [],
  aliases: [],
  construction: {
    en: "A staff stands up the middle in front of a tall five-sided head; two stepped bands of paper spread from the head on each side, and three paper streamers hang under them, each folded into four blocks. The head's tip stands on the top of the layout circle; heights are measured up from the centre. Its shoulders stand 18.5 either side at 82.5 and its foot 12.5 either side at 17.5. The staff is 8 wide, from 55, inside the head, down to -87. The bands are cut from three circles struck from the head's tip, of 34.5, 56.5 and 76.5. The upper band lies between the first two, under a line ruled through (47, 74) and (34, 78.5); its end is ruled from (47, 74) down to the middle circle. The outer band lies between the last two, under a line ruled through (66.5, 61.5) and (49, 66); where that line meets the outer circle is the band's tip. Each streamer hangs from the outer circle and is four four-sided blocks; each fold is a line ruled across it between two corners read from the cell, the outer corner first. The outer streamer folds at (70, 32.5) to (58.5, 18.5), (88.5, 12) to (72, 4) and (89, -11.5) to (73.5, -15), and ends at (91, -29.5) to (75, -31); the middle one folds at (52.5, 10) to (37, 3.5), (63, -8) to (45.5, -14) and (65, -29) to (46.5, -34), and ends at (68.5, -47.5) to (49, -52.5); the inner one folds at (30, 0.5) to (13.5, -3), (36.5, -21) to (17.5, -22) and (32.5, -41) to (13, -41.5), and ends at (29, -60.5) to (10, -61.5). Their sides meet the outer circle 53 and 42, 40 and 24.5, and 23 out from the upright, and the inner streamer's inner side starts under the head's foot, 6.5 out. Every printed line is a white line 2.5 wide. The head is inked first, then the right side (its two bands and its streamers), then the left side, the same mirrored, and the staff last.",
    ja: "背の高い五角形の頭の前に、串がまっすぐ立ちます。頭の左右それぞれに、段々になった二枚の紙が広がり、その下に紙垂（しで）が左右三本ずつ下がります。どの紙垂も、四つに折りたたまれています。頭の先は、紋全体を収める円のいちばん上にあります。高さは中心から上へ測ります。肩は中心の縦の線から左右に18.5、高さ82.5、下の角は左右に12.5、高さ17.5です。串は幅8で、頭の中の高さ55から、下は-87までです。二枚の紙は、頭の先を中心にした半径34.5、56.5、76.5の三つの円で作ります。上の紙は一つ目と二つ目の円の間にあり、(47, 74)と(34, 78.5)を通る直線より下です。その端は、(47, 74)から二つ目の円まで引いた直線です。外側の紙は二つ目と三つ目の円の間にあり、(66.5, 61.5)と(49, 66)を通る直線より下です。この直線が三つ目の円と交わるところが、紙の先です。紙垂は三つ目の円から下がり、四つの四角形でできています。折り目は、紋帳の図から読んだ二つの角を結ぶ直線です（外側の角を先に書きます）。外側の紙垂の折り目は(70, 32.5)と(58.5, 18.5)、(88.5, 12)と(72, 4)、(89, -11.5)と(73.5, -15)を結ぶ線で、下の端は(91, -29.5)と(75, -31)を結ぶ線です。真ん中の紙垂の折り目は(52.5, 10)と(37, 3.5)、(63, -8)と(45.5, -14)、(65, -29)と(46.5, -34)、下の端は(68.5, -47.5)と(49, -52.5)です。内側の紙垂の折り目は(30, 0.5)と(13.5, -3)、(36.5, -21)と(17.5, -22)、(32.5, -41)と(13, -41.5)、下の端は(29, -60.5)と(10, -61.5)です。紙垂の両側の線は、中心の縦の線から53と42、40と24.5、23のところで三つ目の円に交わります。内側の紙垂のいちばん内側の線は、頭の下の辺の下、縦の線から6.5のところから始まります。本に刷られた線は、すべて幅2.5の白い線にします。最初に頭を塗り、次に右側（二枚の紙と紙垂）を塗り、それを左右反転した左側を塗り、最後に串を塗ります。",
  },
  measured:
    "From the cell, in its pixels (1.6 to a unit; the centre on the fold line, with the head's tip and the outer streamers' lowest outer corners on the layout circle). The cell folds onto itself about an upright line, which was found by turning and sliding a mirror image of the cell until it fitted best; the tilt that fitted best was none. What was read as the intent: a wand that is the same on both sides, each corner the mean of the cell's two sides, and the bands' three arcs about one centre. The two sides of the print differ: the right side's bands stand 6 to 7 pixels higher than the left's, and its outer streamer is shorter (its foot 23 pixels higher). Ours takes the mean of each pair of corners: the outer streamer's corners moved by about 8 units at most (12.8 pixels) to reach it, the middle and inner streamers' by up to 4, the head's corners by up to 2. The head: the print's tip stands 5 pixels left of the fold line and its two top edges lean unequally; ours has its tip on the line, the shoulders 29.5 pixels either side (left 31.5, right 27.6) and the foot 20 either side (left 18.5, right 21.5), the foot's printed line 141 pixels down. The staff: printed lines at 205 and 217.5 pixels (a centre 0.75 right of the fold), from 81 down to 308; ours is centred, 12.5 pixels (8 units) between the lines' middles. The bands: the three arcs, both sides together, fit circles about one point on the fold line within 2 to 4 pixels (the 4 being the two sides' difference in height); with that point on the head's tip, radii of 122.5, 90.2 and 54.9 pixels, within 1.9, 3.9 and 3.6; ours are struck from the tip, at 76.5, 56.5 and 34.5. The bands' straight top edges and the upper band's end are the mean of the two sides' fitted lines. The streamers: every fold and side was fitted as a line to the printed line's middle, and each corner is where two meet. The left side's outer streamer shows a short step (16 pixels) where its first fold meets the middle streamer; the right side has none, and ours takes the mean corner, with no step. Where two neighbouring streamers' sides come near the bands' arc, a few printed lines stop 3 to 5 pixels short of it; they are read as reaching it, since a line that stopped short would leave a streamer's outline open. The print's lines are about 2.5 pixels wide; ours are white lines 2.5 units (4 pixels) wide down their middles, the family's usual white line, so a little heavier than the print's. No Commons picture was used.",
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, second row, fourth column from the right: 一本幣", ja: "左頁、二段目、右から四列目「一本幣」" }, read: "2026-12-07", measured: true },
  build: ipponHeiBuild,
});

export const warikakeIpponHei = defineCrest({
  id: "warikake-ippon-hei",
  name: { en: "Single gohei wand with split streamers", ja: "割り掛け一本幣" },
  reading: "わりかけいっぽんへい",
  romaji: "warikake ippon hei",
  frame: "none",
  motifs: [{ motif: "hei", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["わりかけ一本へい"],
  construction: {
    en: "A staff stands up the middle in front of a tall five-sided head. On each side three four-sided blocks of paper step outward and down from beside the head, each lying over the next. Under the first block the paper is split into two strips of three blocks each; the middle block of the strip by the staff has a fold across its corner. The head's tip stands on the top of the layout circle, its shoulders 17.5 either side at 89 and its foot 12.5 either side at 22. The staff is 8 wide, from 68, inside the head, down to -95.5. One side is drawn from corners read from the cell and turned over for the other; every printed line is a white line 2.5 wide, with sharp corners.",
    ja: "背の高い五角形の頭の前に、串がまっすぐ立ちます。左右それぞれに、四角い紙が三枚、頭の横から外へ下へと段になり、上の紙が次の紙に重なります。一枚目の下では紙が二本に分かれ、それぞれ三枚ずつ下がります。串に近いほうの二枚目には、角を横切る折り目があります。頭の先は割り付けの円のいちばん上にあり、肩は左右に17.5、高さ89、下の角は左右に12.5、高さ22です。串は幅8で、頭の中の高さ68から、下は-95.5までです。片側を図から読んだ角で描き、裏返してもう片側にします。図の線はすべて幅2.5の白い線にし、角はとがらせます。",
  },
  measured: "The cell is an outline drawing about 310 pixels high, 1.615 pixels to a unit, with the head's tip and the staff's foot on the layout circle. Each corner is the mean of the cell's two sides, which differ by up to about 7 units: on the left the first block is 20 wide and stands clear of the head, on the right it is 13 wide at the top and has a slanting line down it; the lowest blocks hang to -58 on the left and -47 on the right. The first block reaches from 66.5 down to 28.5, the second from 41.5 to 0.5 and the third from 10.5 to -27, 84 from the upright at its outer foot. The two strips hang from 28.5 to about -50.",
  note: {
    en: "The paper and the staff are ink and each printed line is a white line, as the single wand (一本幣) has them. The print's two sides are unlike; one side was drawn from the mean of each pair of corners and turned over, so neither printed side is matched exactly. A slanting line down the right side's first block, which the left side lacks, is left out.",
    ja: "紙と串を墨にし、図の線は白い線にしました。一本幣と同じ描き方です。図は左右で形が違うので、左右の角を平均して片側を描き、裏返しました。そのため、図の左右どちらともぴったりは合いません。右側の一枚目にある斜めの線は左側にないので、描いていません。",
  },
  source: { ...SHINSEN_MONCHO, frame: 10, place: { en: "left page, third row, fourth column from the right: わりかけ一本へい", ja: "左頁、三段目、右から四列目「わりかけ一本へい」" }, read: "2026-12-22", measured: true },
  build: warikakeIpponHeiBuild,
});
