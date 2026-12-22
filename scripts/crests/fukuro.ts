import { RING_GAP } from "../construct/builder.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaNiTachiFukuroBuild } from "./drawn/chuwa-ni-tachi-fukuro.ts";
import { itowaNiMaruFukuroBuild } from "./drawn/itowa-ni-maru-fukuro.ts";
import { mitsuFukuroBuild } from "./drawn/mitsu-fukuro.ts";
import { PAIRED_BAG_REACH, futatsuFukuroBuild, fukuroBuild, hosowaNiFutatsuFukuroBuild, itowaNiKakuFukuroBuild } from "./drawn/fukuro.ts";
import { defineCrest } from "./util.ts";

export const fukuro = defineCrest({
  id: "fukuro",
  name: { en: "Bag", ja: "袋" },
  reading: "ふくろ",
  romaji: "fukuro",
  frame: "none",
  motifs: [{ motif: "bag", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ふくろ"],
  construction: {
    en: "An arched mouth curls at both shoulders above a thick, curved cord. The cord has a narrow opening between its two edges and passes through two pairs of open loops. Five pleats fan up from the cord, and two pairs fall into the three pouch lobes. The shoulders, loop openings and pouch lobes were averaged from left and right. The print's cord and the tips of the pleats lean slightly higher on the right, by up to 5 units. The 8-unit tie and the cloth edges follow the measured bow, struck about a chosen centre 246 above the middle at radii 232 and 246 for the cloth and 239 for the middle of the tie. The slit is 1.6 wide and runs through both ends of the tie. The rim radii 18, 16, 13, 22, 22, 23, 24 and 29, and the pouch radii 67, 38, 27, 34, 47 and 57, were chosen through the measured joins, with centres on the perpendicular bisectors. The two lip curls are struck at (46, 77) and its mirror with radius 5.6, set from their span and position in the print. The loops are nearly round rings of radii 17 and 16.5 through the measured ends; each inner edge is inset by 0.12 of the loop's length and scaled by 0.79, and the cloth is cut back 1.55 around each ring so the ring stays whole. The pouch's lower lobes and middle bulb stand a little fuller than the print's, whose neck notches are deeper. The pleat radii 54 and 38 above the tie and 69, 43, 46 and 28 below it were chosen from the print's bows. The pleat gaps are 1.55 wide and stop at their printed ends.",
    ja: "袋口は弓なりで、左右の肩が巻いています。その下を幅のある結び紐が弧を描いて通ります。紐の二本のふちの間には細いすき間があり、左右に二つずつ、開いた輪が付きます。紐から上に五本、下に左右二本ずつのひだが伸び、袋の下には三つのふくらみがあります。肩、紐の輪のすき間、袋の下のふくらみは、左右を測って平均を取りました。この大きさでは、図の袋口は幅約180、袋の下端は中心から約91下にあります。図では紐とひだの先が右で最大約5高くなります。紐は真ん中で幅約8あり、内側の輪のそばでは約6高くなります。この曲がりに合わせ、弧の中心を上へ246の位置に決めました。布のふちは半径232と246、紐の真ん中は半径239です。紐の中の幅1.6の白は紐の両端まで通します。測ったつなぎ目を通るよう、袋口の半径は18、16、13、22、22、23、24、29、袋の下は67、38、27、34、47、57としました。弧の中心はそれぞれ両端から等しい距離にあります。肩の巻きは図で直径約11あり、右では外へ46、上へ77を中心に半径5.6とし、左は左右対称の位置です。紐の輪の高さは内側が約32、外側が約30です。輪は測った両端を通る半径17と16.5のほぼ円の輪で、内側のふちは輪の長さの0.12だけ内へ寄せて0.79倍にし、輪が欠けないよう、まわりの布を1.55だけ切り下げました。袋の下のふくらみは紋帳より少し大きく、紋帳のくびれの切れ込みはもっと深くなっています。ひだは図の曲がりに合わせ、上では半径54と38、下では69、43、46、28の弧を選びました。幅1.55の白いすき間は、図でひだが終わるところまでです。",
  },
  measured: "At the drawing's scale the printed mouth spans about 180 units and the pouch drops 91 below the middle. The tie is about 8 units wide in the middle and rises about 6 by the inner loops. The loop at each mouth corner is about 32 high and the one outside it about 30 high. The two shoulder curls are about 11 across.",
  note: {
    en: "The figures, the averaging of left and right and the departures from the print are listed with the construction.",
    ja: "数値、左右の平均、紋帳との違いは作図の説明に書きました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, second row, first column from the right: ふくろ", ja: "左頁、二段目、右から一列目「ふくろ」" }, read: "2026-12-08", measured: true },
  build: fukuroBuild,
});

export const hosowaNiFutatsuFukuro = defineCrest({
  id: "hosowa-ni-futatsu-fukuro",
  name: { en: "Two bags in a thin ring", ja: "細輪に二つ袋" },
  reading: "ほそわにふたつふくろ",
  romaji: "hosowa ni futatsu fukuro",
  frame: "ring-thin",
  motifs: [{ motif: "bag", count: 2, arrangement: "stacked" }],
  families: [],
  aliases: ["細ワニ二ッ袋"],
  construction: {
    en: "Two drawstring bags face belly to belly. Each has a broad flared mouth and tied cords with small beads. The pair stands inside a thin ring.",
    ja: "二つの袋のふくらみを向かい合わせます。袋口を広げ、結び紐の端に小さな玉を付けます。その対を細輪に収めます。",
  },
  measured: "The two opposed pouches nearly meet at their rounded bellies. The crop gives the frame about one sixteenth of its radius. The drawing balances the opposed bags and the curled corners on their mouths.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, first row, second column from the right: 細ワニ二ッ袋", ja: "左頁、一段目、右から二列目「細ワニ二ッ袋」" }, read: "2026-11-26", measured: true },
  build: hosowaNiFutatsuFukuroBuild,
});

export const maruNiFutatsuFukuro = defineCrest({
  id: "maru-ni-futatsu-fukuro",
  variantSource: {
    en: "No cell of its own in the 1892 crest book: frame 32, where the book prints its bags, has the two bags only in a thin ring (細ワニ二ッ袋, left page, first row, second column from the right), not in a medium ring. The bags are that cell's, as the package's 細輪に二つ袋 hosowa-ni-futatsu-fukuro draws them, unchanged but for their size; the thin ring is replaced by the package's medium ring with the package's white inside it (rule 6), and the flaps' shoulders, the bags' farthest points, reach 0.79 of the radius, the ring's white.",
    ja: "1892年の紋帳に、この紋そのものの図はありません。紋帳の袋が並ぶ32コマには、細輪に入った二つ袋（「細ワニ二ッ袋」、左頁、一段目、右から二列目）はありますが、中輪に入ったものはありません。袋は、このパッケージの「細輪に二つ袋」が描くその図の袋で、大きさだけを変えています。細輪をこのパッケージの中輪（ルール6）に替え、輪の内側の白を残して、いちばん遠い袋口の肩が半径の0.79倍、輪の内側の白に届くようにしています。",
  },
  name: { en: "Two bags in a circle", ja: "丸に二つ袋" },
  reading: "まるにふたつふくろ",
  romaji: "maru ni futatsu fukuro",
  frame: "ring-medium",
  motifs: hosowaNiFutatsuFukuro.motifs,
  families: [],
  aliases: ["two bags in a ring", "丸に二ッ袋"],
  construction: { en: "The two bags of the thin-ringed crest, set in a ring about a tenth of the diameter thick, a narrow gap inside it.", ja: "細輪に二つ袋と同じ二つの袋を、直径の約10分の1の太さの輪の中に、狭いすき間を残して収めます。" },
  source: hosowaNiFutatsuFukuro.source,
  build(c) {
    futatsuFukuroBuild(c, (c.ring("ring-medium") - RING_GAP) / PAIRED_BAG_REACH);
  },
});

export const itowaNiKakuFukuro = defineCrest({
  id: "itowa-ni-kaku-fukuro",
  name: { en: "Square bag in a thread ring", ja: "糸輪に角袋" },
  reading: "いとわにかくふくろ",
  romaji: "itowa ni kaku fukuro",
  frame: "ring-thread",
  motifs: [{ motif: "bag", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニ角袋"],
  construction: {
    en: "A faceted pouch with small stitched sprigs is tied with a four-loop cord. A thread ring surrounds the square bag.",
    ja: "縫い取りの小さな枝模様がある角張った袋を、四つの輪のある紐で結び、糸輪に収めます。",
  },
  measured: "The pouch has broad angled shoulders, a four-loop knot and a short hanging tag above it. The thread ring just contains the bag at the shoulders and lower corners. The scattered stitch marks retain their uneven positions.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, third row, second column from the right: 糸ワニ角袋", ja: "左頁、三段目、右から二列目「糸ワニ角袋」" }, read: "2026-11-26", measured: true },
  build: itowaNiKakuFukuroBuild,
});

export const chuwaNiTachiFukuro = defineCrest({
  id: "chuwa-ni-tachi-fukuro",
  name: { en: "Upright drawstring bag in a circle", ja: "中輪に立ち袋" },
  reading: "ちゅうわにたちふくろ",
  romaji: "chūwa ni tachi fukuro",
  frame: "ring-medium",
  motifs: [{ motif: "bag", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワニ立ふくろ"],
  construction: {
    en: "Strike the medium ring and the two flared lips of the bag. Rule an angular pouch with a centre seam and repeat one curl over both faces. Mirror the compact bow loops at the knot.",
    ja: "中輪と広い袋口を左右に打ち、中心に縫い目のある角張った胴を引きます。二つの面に同じ渦を並べ、結び目の輪を左右同じ形にします。",
  },
  measured: "The cell has a circle about 305 pixels across and a pouch body about 155 pixels wide. The bottom of the working pouch reaches 76 of the 79.2 units inside the medium ring. Matching arcs shape the mouth and matching cord runs meet in its middle.",
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, fourth row, first column from the right: 中ワニ立ふくろ", ja: "左頁、四段目、右から一列目「中ワニ立ふくろ」" }, read: "2026-11-27", measured: true },
  build: chuwaNiTachiFukuroBuild,
  placementBuild: { module: new URL("./drawn/chuwa-ni-tachi-fukuro.ts", import.meta.url), export: "chuwaNiTachiFukuroBuild" },
});

export const itowaNiMaruFukuro = defineCrest({
  id: "itowa-ni-maru-fukuro",
  name: { en: "Round bag in a thread ring", ja: "糸輪に丸袋" },
  reading: "いとわにまるふくろ",
  romaji: "itowa ni maru fukuro",
  frame: "ring-thread",
  motifs: [{ motif: "bag", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["糸ワニ丸ふくろ"],
  construction: {
    en: "Strike the ring at the width the cell shows. Draw the round pouch from its foot up both sides alike, and the gathered mouth with its folds as the cell has them. Tie the neck with a round knot and two cord loops on each side. Cut the pleats, three scrolls and the small landscape at the foot as white lines.",
    ja: "糸輪を図の幅で打ちます。丸い袋の胴を底から左右同じ形に引き、口のひだは図のとおりに描きます。首を丸い結び目と左右二つずつの紐の輪で結びます。胴のひだ、三つの渦、下の小さな景色は白い線で入れます。",
  },
  measured: "The cell is an outline drawing with a ring about 311 pixels across. The middles of the ring's two printed lines stand 5.7 units apart, so the ring is 5.5 wide. The pouch is 106 wide and reaches 77.5 below the middle. The mouth rises to 85 above it. The upper loops of the bow reach 39 from the upright and the lower loops 47. Every white line is 1.5 wide: a width chosen for this drawing, narrower than the 1.8 of the published paired bags (二つ袋) because the lines at the foot of the cell stand as little as 4 units apart.",
  note: {
    en: "The cloth and the cords are ink and each printed line is a white line. The print's bag stands about 5 units right of the middle of its ring and is centred here. The two sides of the pouch were averaged. The loops of the bow, which the print draws about 2 units higher on the left than on the right, are made alike, and the knot is a plain circle with two crossing lines. The folds of the mouth and the patterns on the cloth keep their unlike sides.",
    ja: "布と紐を墨にし、図の線は白い線にしました。図の袋は輪の中心より約5右にありますが、ここでは中心に置きました。胴は左右を平均しました。図では紐の輪が左で約2高く、右で低くなっていますが、左右同じ形にし、結び目は丸に二本の線を交差させました。口のひだと布の模様は、図のとおり左右で違います。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, second row, second column from the right: 糸ワニ丸ふくろ", ja: "左頁、二段目、右から二列目「糸ワニ丸ふくろ」" }, read: "2026-12-22", measured: true },
  build: itowaNiMaruFukuroBuild,
});

export const mitsuFukuro = defineCrest({
  id: "mitsu-fukuro",
  name: { en: "Three bags", ja: "三つ袋" },
  reading: "みつふくろ",
  romaji: "mitsu fukuro",
  frame: "none",
  motifs: [{ motif: "bag", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッふくろ"],
  construction: {
    en: "Strike the layout circle and three spokes. On the upright spoke draw one bag with its pouch to the middle: the tied neck across the spoke, the pouch below it, and the open mouth above it spreading to a scalloped rim on the circle. Turn the same bag to the other two spokes.",
    ja: "割り付けの円と三本の軸を打ちます。上の軸に、胴を中心に向けた袋を一つ描きます。軸をまたいで首を結び、その下に胴、その上に開いた口を広げ、波形の縁を円に合わせます。同じ袋を残りの二本の軸に回します。",
  },
  measured: "The cell is an outline drawing about 320 pixels across. Each bag is tied 62.4 from the middle with a band 5.6 wide. Its pouch is 80 wide and comes to 7.9 from the middle. Its mouth spreads 58 degrees to each side of its spoke and its scalloped rim lies between 91.5 and 96 from the middle. Every white line is 1.8 wide, the width the published paired bags (二つ袋) use, the slit along the tie included.",
  note: {
    en: "The cloth is ink and each printed line is a white line. One bag was drawn from the means of the three printed bags, which differ by a few units, and both its sides are made alike. The print's top bag sits about 4 units lower than the other two, and its pouches touch near the middle; here a small gap is left between them. The folds inside each mouth are drawn as one curved lip line a side, and the two small curls on its rim are round cuts that open through the rim.",
    ja: "布を墨にし、図の線は白い線にしました。図の三つの袋は少しずつ形が違うので、三つを平均した袋を一つ描き、左右も同じ形にしました。図では上の袋がほかの二つより約4低く、胴どうしが中心の近くでふれていますが、ここでは少しすき間をあけました。口の中のひだは左右一本ずつの曲がった線にまとめ、縁の二つの小さな巻きは、縁に開いた丸い切り込みにしました。",
  },
  source: { ...SHINSEN_MONCHO, frame: 32, place: { en: "left page, third row, first column from the right: 三ッふくろ", ja: "左頁、三段目、右から一列目「三ッふくろ」" }, read: "2026-12-22", measured: true },
  build: mitsuFukuroBuild,
});
