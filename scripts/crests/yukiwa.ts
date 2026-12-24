import { SHINSEN_MONCHO } from "./books.ts";
import { chuwaKirikomiBuild } from "./drawn/chuwa-kirikomi.ts";
import { itsutsuYukiwaBuild } from "./drawn/itsutsu-yukiwa.ts";
import { kokumochiYukiwaBuild } from "./drawn/kokumochi-yukiwa.ts";
import { koriYukiwaBuild } from "./drawn/kori-yukiwa.ts";
import { maruYukiwaBuild } from "./drawn/maru-yukiwa.ts";
import { yamataniNoYukiwaBuild } from "./drawn/yamatani-no-yukiwa.ts";
import { hanagurumaYukiwaBuild } from "./drawn/hanaguruma-yukiwa.ts";
import { flowingSnow, harukazeSnow, iceSnow, iwakazeSnow, kumoSnow, mountainSnow, springSnow, tsuraraSnow } from "./drawn/yukiwa-variants.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const hanagataYukiwa = defineCrest({
  id: "hanagata-yukiwa",
  name: { en: "Flower-shaped snow ring", ja: "花形雪輪" },
  reading: "はながたゆきわ",
  romaji: "hanagata yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  source: cell(41, "left page, second row, first column from the right: 花がたゆきわ", "左頁、二段目、右から一列目「花がたゆきわ」"),
  measured: "In the 1892 cell the wheel spans about three fifths of the outer diameter. The small central disc spans about a sixth. Six broad crowns, each with three rounded bumps and a rounded opening, meet the rim along a short arc. The drawing uses outer and inner wheel radii of 59 and 51.5, and six matching petals at exact sixth-turns. The opened slot is 7.5 units wide.",
  construction: {
    en: "Strike two circles for the rim and set a round hub in the open middle. Seat a broad petal on the outer arc, overlapping the rim by one unit. Its three rounded bumps join along tangents and a round-ended aperture points outward from the foot. Turn the same petal at exact sixths of the circle.",
    ja: "二つの円で車輪を描き、中央の空きに丸い心を置きます。幅広い花びらの足を外の円弧に沿わせ、輪に1だけ重ねます。花びらの三つの丸い山を接線でつなぎ、足元から外へ向けて先の丸い穴を抜きます。同じ花びらを6分の1回転ずつ回して置きます。",
  },
  build: hanagurumaYukiwaBuild,
});

export const iwakazeNoYukiwa = defineCrest({
  id: "iwakaze-no-yukiwa",
  name: { en: "Iwakaze snow ring", ja: "岩風の雪輪" },
  reading: "いわかぜのゆきわ",
  romaji: "iwakaze no yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  source: cell(41, "left page, row 2, third column from the right: 岩風のゆきワ", "左頁、二段目、右から三列目「岩風のゆきワ」"),
  measured:
    "The printed arms reach about 140 to 155 pixels from the centre. The three pointed arms are about 45 pixels wide at mid-length, and the three arms between them are ruled lines. The central disc spans about 42 pixels. The drawing uses a hub radius of 13, compass arcs of radius 84 for the lens arms and plain spokes 88 from the middle.",
  construction: {
    en: "Three compass lenses alternate with three straight spokes around a round centre. Each lens reaches the outer circle, and a thin white gap parts it from the centre. The uppermost arm is a straight spoke.",
    ja: "丸い中心のまわりに、コンパスで作るレンズ形と、直線で作る細い棒を三つずつ交互に置きます。レンズ形の先は外円に届かせ、丸い中心との間に細い白いすき間を残します。いちばん上は直線の棒です。",
  },
  build: iwakazeSnow,
});

export const tsuraraYukiwa = defineCrest({
  id: "tsurara-yukiwa",
  name: { en: "Icicle snow ring", ja: "つらら雪輪" },
  reading: "つららゆきわ",
  romaji: "tsurara yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  source: cell(41, "left page, row 4, second column from the right: つららゆきワ", "左頁、四段目、右から二列目「つららゆきワ」"),
  measured:
    "The outer hexagon in the print reaches about 94 pixels from the middle, the inner one about 69, and the central disc about 22. Each short stem forks to three discs at about 140 from the middle. The drawing takes hexagon radii 58 and 44, a 14-unit central disc, and 10-unit discs at the ends of the forks.",
  construction: {
    en: "A broad hexagonal band surrounds a central disc. One straight stem rises from each corner and forks into three branches, each tipped with a small disc. The branches and discs repeat at intervals of a sixth of a turn.",
    ja: "丸い中心を太い六角形の帯で囲みます。六つの角からまっすぐな軸を一本ずつ伸ばし、三本に分け、それぞれの先に小さな丸を置きます。枝と丸は6分の1回転ずつ回したところに作ります。",
  },
  build: tsuraraSnow,
});

export const yamayukiYukiwa = defineCrest({
  id: "yamayuki-yukiwa",
  name: { en: "Mountain snow ring", ja: "山雪雪輪" },
  reading: "やまゆきゆきわ",
  romaji: "yamayuki yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  source: cell(41, "left page, row 1, fourth column from the right: 山雪ゆきワ", "左頁、一段目、右から四列目「山雪ゆきワ」"),
  measured:
    "On a reach of 96 units the print’s outer hexagon has its corners about 58.5 from the middle at the outside of its line, the inner hexagon about 41.5 at the inside of its line, and the disc is about 14.5 in radius. The bud on the top corner is about 16 wide and ends at the outer circle. Its leaves leave the bud about 64 and 76 from the middle and end about 28 to the side. Its three bristles on each side are 4 to 5 apart, from about 84 outward, and rise a little toward their ends. The six sprigs differ in the print; the drawing takes the top one and turns it to the six corners. The print is in outline, and the drawing fills the band, the disc, the buds and the leaves.",
  construction: {
    en: "Step the compass round a circle for the six corners of a broad hexagonal band about a central disc. On each corner stands a long bud made of two wide arcs, rounded at its tip where it touches the outer circle. Two pointed leaves on each side lean out from the bud, each half of a slender lens. Three short straight bristles on each side rise from the bud near its tip. A narrow white line parts the bud from the band and the leaves from the bud. The same sprig is turned to all six corners.",
    ja: "コンパスで円を六つに区切り、丸を囲む太い六角形の帯を描きます。六つの角に、二本の大きな弧でできた細長いつぼみを立てます。つぼみの先は丸め、外の円にふれさせます。つぼみの両側に、細いレンズ形の半分でできた先のとがった葉を二枚ずつ、外へ傾けて置きます。つぼみの先の近くから、短くまっすぐな線を両側に三本ずつ出します。つぼみと帯の間、葉とつぼみの間は細い白い線で分けます。同じ枝を六つの角に回して置きます。",
  },
  build: mountainSnow,
});

export const nagareYukiwa = defineCrest({
  id: "nagare-yukiwa",
  name: { en: "Flowing snow ring", ja: "流れ雪輪" },
  reading: "ながれゆきわ",
  romaji: "nagare yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  source: cell(41, "left page, row 4, third column from the right: ながれゆきワ", "左頁、四段目、右から三列目「ながれゆきワ」"),
  measured:
    "From the cell, with the outermost beads’ far edges taken as 96 units from the centre (1.64 pixels to a unit). The six small circles on the spokes stand about 74 from the centre, and the five circles round each stand 18 to 23 from it, a sixth of a turn apart; the circles are about 4 in radius and the lines about 1.4 wide. On the top spoke the long blade leaves the spoke between about 24 and 32 from the centre and ends about 29 to the left and 57 up; the short blade leaves it between about 26 and 35 and ends about 20 to the right and 37 up. The blades differ from spoke to spoke in the print. Ours has beads of radius 4.2 at 17.8 from hubs of radius 3 at 74, lines 2 wide, a long blade from 22 and 32 on the spoke to a tip 32 across and 55 up, and a short blade from 24 and 31 to a tip 20 across and 36 up. The print is in outline; ours fills the small circles and the blades.",
  construction: {
    en: "Three thin lines cross at the centre, a sixth of a turn apart. Each of the six spokes ends in a small bead, and five short rays leave the bead a sixth of a turn apart, each tipped with a larger bead; the outermost beads touch the outer circle. From every spoke two curved blades sweep out, a long one on the left and a short one on the right as the spoke points up. Each blade lies between two compass arcs that leave the spoke a little apart and meet at its tip. All six spokes are the same, so the blades turn one way round the centre.",
    ja: "細い線を三本、6分の1回転ずつ回して中心で交わらせます。六本の軸の先に小さな丸を置き、そこから短い線を五本、6分の1回転ずつ開いて出し、先にそれぞれ少し大きい丸をつけます。いちばん外の丸は外の円にふれます。どの軸からも、曲がった葉を二枚出します。軸を上に向けたとき、左が長い葉、右が短い葉です。葉は、軸の少し離れた二つの点から出て葉先で合う、二本のコンパスの弧の間です。六本の軸はみな同じなので、葉は中心のまわりを同じ向きに流れます。",
  },
  build: flowingSnow,
});

export const kumazasaNoYukiwa = defineCrest({
  id: "kumazasa-no-yukiwa",
  name: { en: "Bear bamboo-grass snow ring", ja: "熊笹の雪輪" },
  reading: "くまざさのゆきわ",
  romaji: "kumazasa no yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }, { motif: "bamboo-grass", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["くまさのゆきわ"],
  source: cell(41, "left page, row 4, first column from the right: くまさのゆきわ", "左頁、四段目、右から一列目「くまさのゆきわ」"),
  measured:
    "The print has three equal sectors in a circle about 310 pixels across, with about nineteen parallel hatches to a sector and a three-leaf cluster on the end of each of the three dividing rays. The drawing takes a spacing of 7.5 and a line weight of 3.2, with each ray ending 70 from the middle at a cluster of narrow lenses.",
  construction: {
    en: "Three straight rays divide the circle into thirds. Parallel bands run from the sloping edges of each sector to the outer circle. At the end of each ray stand three narrow bamboo-grass leaves drawn as compass lenses, with the middle one on the ray.",
    ja: "まっすぐな三本の線で円を三等分します。それぞれの区画の斜めの辺から外円まで、平行な帯を並べます。三本の線の先にはレンズ形の細い熊笹の葉を三枚ずつ置き、真ん中のレンズ形を線の上にそろえます。",
  },
  note: {
    en: "Two or three letters of the label run together. We read them as くまさ, for 熊笹 (kumazasa, a bamboo grass), as the small leaves look like bamboo grass, but we are not certain.",
    ja: "紋帳の名前は二、三字が続いていて読みにくくなっています。小さな葉が笹に見えるので「くまさ」、つまり熊笹（くまざさ）と読みましたが、確かではありません。",
  },
  build: kumoSnow,
});

export const kokumochiYukiwa = defineCrest({
  id: "kokumochi-yukiwa",
  name: { en: "Snow ring on a black disc", ja: "石持ち雪輪" },
  reading: "こくもちゆきわ",
  romaji: "kokumochi yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }, { motif: "black-disc", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["石持ゆきワ", "石持ゆきわ"],
  source: cell(41, "left page, row 1, first column from the right: 石持ゆきワ", "左頁、一段目、右から一列目「石持ゆきワ」"),
  measured: "The pale snow opening has six scalloped lobes approaching the round edge and six inlets reaching less than halfway across the radius. Its tips stay two units inside the disc to keep the edge continuous.",
  construction: {
    en: "Strike a black disc. Build one scalloped snow lobe from compass arcs, repeat it around the centre and leave its silhouette white. Keep a fine rim continuous at all six tips.",
    ja: "黒い円を打ちます。弧でふくらんだ雪の裂片を六つ並べ、その形を白く抜きます。六つの先でも細い黒い縁が途切れないようにします。",
  },
  build: kokumochiYukiwaBuild,
});

export const harukazeNoYukiwa = defineCrest({
  id: "harukaze-no-yukiwa",
  name: { en: "Spring wind snow ring", ja: "春風の雪輪" },
  reading: "はるかぜのゆきわ",
  romaji: "harukaze no yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["春風の雪ワ", "春風雪"],
  source: cell(41, "left page, first row, third column from the right: 春風の雪ワ", "左頁、一段目、右から三列目「春風の雪ワ」"),
  measured: "The six arms of the printed snow reach about 155 pixels from the middle. An arm is about 65 pixels across at the broadest point, and the re-entrant curve between arms reaches about 45 pixels from the middle. Small scallops break up the outer shoulders. The drawing repeats a common compass profile at six equal angles.",
  construction: {
    en: "Shape six narrow leaf-like lobes with compass arcs. Each broadens at the shoulder and narrows to the rounded inlet between neighbouring lobes.",
    ja: "弧をつないで細い葉形を六つ作ります。それぞれ肩を少しふくらませ、となりとの間の丸いくぼみに向かって細くします。",
  },
  build: harukazeSnow,
});

export const haruNoYuki = defineCrest({
  id: "haru-no-yuki",
  name: { en: "Spring snow", ja: "春の雪" },
  reading: "はるのゆき",
  romaji: "haru no yuki",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["春雪のゆきワ", "春雪の雪輪"],
  source: cell(41, "left page, second row, second column from the right: 春雪のゆきワ", "左頁、二段目、右から二列目「春雪のゆきワ」"),
  measured: "The rounded lobes reach about 153 pixels from the middle and the open central circle has a radius of about 44 pixels. Rounded inlets between the lobes reach about two fifths of the outer radius. The drawing evens out the printed variation between the six lobes.",
  construction: {
    en: "Round the ends of six broad snow lobes and curve their necks inward between the lobes. Leave a round opening at the centre.",
    ja: "幅の広い雪の裂片を六つ並べ、先を丸くします。裂片の間は内へ曲げ、中央には丸い穴を残します。",
  },
  build: springSnow,
});

export const itsutsuYukiwa = defineCrest({
  id: "itsutsu-yukiwa",
  name: { en: "Snow ring of five", ja: "五つ雪輪" },
  reading: "いつつゆきわ",
  romaji: "itsutsu yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["五ッ雪輪"],
  construction: {
    en: "A band about a plain round of white, its outer edge rising and falling in ten round bumps, a big one and a small one in turn. Every bump is a circle: the big ones reach the layout circle and the small ones stop a little inside it. Each big bump holds a small white round. One unit, a big bump with half a small bump either side, is built in full and set round the centre a fifth of a turn apart, clockwise, five in all.",
    ja: "白い丸のまわりを帯が囲み、その外の縁には、大小の丸い山がかわるがわる十個並びます。山はどれも一つの円で、大きい山は外の円に届き、小さい山はそれより少し内側で止めます。大きい山には、それぞれ小さな丸を白く抜きます。大きい山一つと、その両側の小さい山の半分ずつを一組として作図し、時計回りに72度ずつまわして、全部で五組を並べます。",
  },
  measured:
    "From the cell, in its pixels (1.567 to a unit, the big bumps' outer edge on the layout circle), with the band inked from the outer edge of its outer line to the middle of its inner line, as for 雪輪. The inner line is a circle 110.7 from its centre, so 70.6 (ours 70.5). The outer line's own centre is about 6.4 pixels, 4 units, above the inner circle's; ours are one centre. This is the largest regularisation: measured from the inner circle's centre, the print's band is about 29 wide at the top bump and about 18 at the small bump at the bottom, where ours is 25.5 at every big bump and 24 at every small one, so ours is about 4 units narrower at the top and 6 wider at the bottom. About its own centre the outer edge rises and falls in five big bumps and five small ones in turn: the big bumps 41 to 50 degrees wide (mean 46, ours 46.6), reaching 95 to 96.9 (ours 96); the small ones 23 to 29 degrees wide (mean 26, ours 25.4), reaching 93.1 to 96.6 (mean 94.6, ours 94.5); the notches 87.7 to 91.8 out (mean 88.7, ours 89.7, a unit further out, where the two fitted circles meet). The print's notches are drawn with small jogs in the line; ours are clean points. Fitted one by one, the big bumps are circles of radius 46.5 to 57.7 whose centres stand 38.6 to 50.5 out (ours 53 at 43), and the small ones of radius 27.4 to 38.5 standing 56 to 65.6 out (ours 31 at 63.5). Each big bump holds a small loop of line whose inside is white, measured from the outer line's centre: 83.5 to 84.5 out (ours 84), 12 to 12.4 across from line middle to line middle along the line through the centre and about 11.8 across it (ours a white round of radius 6), its white inside a little longer than wide, about 8.8 by 10.4, the five within 4.3 degrees of exact fifths (ours on them). The loop hangs from the outer line: over each loop the print's outer line dips in to about 92.5, so a single line, about 3 wide, parts the loop's white from the outside. Ours keeps the bump round out to 96, so 6 of ink stand above the white round. The print's lines are about 3 wide.",
  source: { ...SHINSEN_MONCHO, frame: 15, place: { en: "right page, first row, fourth column from the right: 五ッ雪輪", ja: "右頁、一段目、右から四列目「五ッ雪輪」" }, read: "2026-12-06", measured: true },
  build: itsutsuYukiwaBuild,
});

export const mizuNoYukiwa = defineCrest({
  id: "mizu-no-yukiwa",
  name: { en: "Water snow ring", ja: "水の雪輪" },
  reading: "みずのゆきわ",
  romaji: "mizu no yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["水のゆきわ"],
  source: cell(41, "left page, third row, second column from the right: 水のゆきわ", "左頁、三段目、右から二列目「水のゆきわ」"),
  measured:
    "The cell is a plain outline with six points, one of them upright, and six hollow sides. The points stand 151 to 158 pixels from the middle, 155 on average, and within about two degrees of exact sixths of a turn. The middle of a side stands 111 to 122 pixels out, 0.71 to 0.78 of the reach of the points and 0.74 on average. The drawing puts the six points on the layout circle and takes each side from a circle of the same radius, which brings the middle of a side to 0.73 of the reach. The printed sides differ from one another by more than that; ours are all the same.",
  construction: {
    en: "Strike the layout circle and step the compass round it from the top, at the same width, to mark six points. Keep the same width and strike a circle through each pair of neighbouring points, its centre outside the crest. The six arcs that bow inward between the points are the outline, and the shape is filled.",
    ja: "外の円を描き、コンパスを同じ幅のまま、上から円のまわりに六つの点を打ちます。同じ幅で、となり合う二つの点を通る円を、中心を紋の外に置いて描きます。点と点の間で内へへこむ六本の弧が輪郭になり、中を塗ります。",
  },
  build: iceSnow,
});

export const chuwaKirikomi = defineCrest({
  id: "chuwa-kirikomi",
  name: { en: "Cut-in medium ring", ja: "中輪切り込み" },
  reading: "ちゅうわきりこみ",
  romaji: "chūwa kirikomi",
  frame: "ring-medium",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中ワ切込"],
  source: cell(41, "left page, second row, fourth column from the right: 中ワ切込", "左頁、二段目、右から四列目「中ワ切込」"),
  measured:
    "Measured from the book's cell in its pixels about the middle dot, the ring's outer edge 147 pixels out. The cell is printed in outline and is read as the package reads its outline cells: the ring black, the band between the two middle hexagons black, the six panels round it black, and the single lines between them white lines. Every line inside the ring runs level or at 60 degrees to level. The middle hexagon has its corners left and right, about 76 pixels out, and the window in it about 61. A short line runs out from each corner to about 105 pixels, where two panels part, and a panel's outer side stands about 121 pixels out and is about 36 long. Taking the panels' outer corners as the reach of the motif, that is 45.6, 37, 63.5 and 72.7 of a reach of 75.7, with outer sides 21.5 long. The drawing takes 45.7 for the corners (the ring's inner edge over the square root of 3, so the corners are where the triangles through six points stepped round that edge cross), 36 for the window, 64 for the ends of the short lines and 72.4 for the outer sides, which then are 22.2 long, with white lines 2.4 wide. The printed ring is about half as wide as the package's medium ring and the panels stop a little short of it; ours is the standard ring with its white (rule 6).",
  construction: {
    en: "Strike the ring and step the compass round its inner edge from the top to mark six points. The two triangles through every other point cross at the six corners of the middle hexagon, which stand left and right. Every other line is parallel to one of those. A second hexagon inside the first leaves a band between them, and a white line follows the first on its outside. A white line runs out from each corner, and between each pair of them stands a panel: its outer side parallel to the hexagon's and its two short sides parallel to the white lines next along, so that the outline is notched where two panels part. The panels' outer corners stand on the circle the motif reaches.",
    ja: "輪を描き、その内側の円のまわりに、コンパスで上から六つの点を打ちます。一つおきの点を通る二つの三角形が交わるところが、真ん中の六角形の六つの角で、角は左右に向きます。ほかの線はどれも、この線のどれかと平行です。内側にもう一つ六角形を引いて、間を帯にし、外側には白い線を一本沿わせます。角から外へ白い線を一本ずつ引き、その間に亀甲形の面を一つずつ置きます。面の外の辺は六角形の辺と平行に、短い二つの辺はとなりの白い線と平行にするので、面と面の分かれ目で輪郭に切れ込みができます。面の外の角は、模様がとどく円の上に置きます。",
  },
  build: chuwaKirikomiBuild,
});

export const komoriYukiwa = defineCrest({
  id: "komori-yukiwa",
  name: { en: "Enclosed snow ring", ja: "籠もり雪輪" },
  reading: "こもりゆきわ",
  romaji: "komori yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["こもりゆきわ"],
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "left page, fourth row, fourth column from the right: こもりゆきわ", ja: "左頁、四段目、右から四列目「こもりゆきわ」" }, read: "2026-12-22", measured: true },
  measured:
    "From the cell, with the points of the teeth taken as 96 units from the middle (1.74 pixels to a unit). The cell is printed in outline and is read as the package reads its outline cells: every piece black and the printed lines white lines. The six teeth point 94 to 97 out, on the lines halfway between the petals, and leave the outline 80 to 88 out and 6.5 to 10 degrees either side of their own line (ours 83.9 out at 8.6 degrees); between a tooth and a petal's tip the outline runs nearly straight. The six outer petals' tips stand 86 to 90.5 out (ours 88) and neighbouring petals meet on the round line inside them; each side bows 4.8 to 7 out from its chord of about 51 (ours 5.7, an arc of width 60). The round line inside them is 47.6 to 54 out (ours 50), and the six petals inside it meet 25 to 34 out, on the next round line, which is 28.5 to 30 out (ours 29); their sides bow 2.3 to 3 (ours 3.2, an arc of width 34). The star in the middle has its points on that line, 25 to 29 out, and its notches 11 to 14.5 out (ours 12); its sides are nearly straight (ours bow 1, an arc of width 50). The printed lines are about 1.5 wide; our white lines are 2. The print is squeezed against the cell's left border, its middle petals stand up to 12 degrees off their sixths and two of them are blunt where their sides reach the round line a little apart; ours are exact sixths, every petal comes to a point as the outer ones do, and the three round figures share one centre.",
  construction: {
    en: "Strike the layout circle and four circles inside it, and rule six lines through the centre, a twelfth of a turn apart, which make twelve rays from it. Six pointed petals stand on every other ray with their tips on the largest inner circle. Each side of a petal is an arc of one compass width from the tip to the point where the ray beside it meets the next circle in, so neighbouring petals meet there. Six smaller petals stand in the same way between the second circle and the third, and inside the third a star of six arms runs in to notches on the smallest circle. Outside the petals the outline runs straight from each petal's tip to the foot of a pointed tooth, which stands on the ray between two petals and reaches the layout circle. Everything is inked; the petals' sides, the star's sides and the second and third circles are white lines.",
    ja: "外の円と、その内側に四つの円を描き、中心を通る線を12分の1回転ずつ回して六本引きます。中心からは十二本の線が出ます。その一本おきの線の上に、先のとがった花びらを六枚置き、先を内側のいちばん大きい円に合わせます。花びらの両側は同じコンパスの幅の弧で、先から、となりの線が次の円と交わる点まで引きます。となり合う花びらはその点で出会います。二番目の円と三番目の円の間にも、同じようにして小さい花びらを六枚置きます。三番目の円の中には六つの先を持つ星を置き、星の切れ込みをいちばん小さい円に合わせます。花びらの外側の輪郭は、花びらの先からとがった歯の付け根まで直線で引きます。歯は花びらと花びらの間の線の上に一つずつ立て、外の円までとどかせます。全体を墨で塗り、花びらの両側の弧、星の辺、二番目と三番目の円を白い線で残します。",
  },
  build: koriYukiwaBuild,
});

export const maruYukiwa = defineCrest({
  id: "maru-yukiwa",
  name: { en: "Bumped snow disc", ja: "丸雪輪" },
  reading: "まるゆきわ",
  romaji: "maru yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ゆきワ"],
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "right page, fourth row, fourth column from the right: ゆきワ", ja: "右頁、四段目、右から四列目「ゆきワ」" }, read: "2026-12-22", measured: true },
  measured:
    "From the cell, in units of which the bumps' crowns stand 96 from the middle (1.59 pixels to a unit). The print is not quite round: about the middle taken its crowns stand 92 to 101 out. The edge is one line that rises and falls in twelve bumps, a wide one and a narrow one in turn. The notches stand 86 to 96.5 out (mean 89.6, ours 89.6); the wide bumps are 29 to 40 degrees wide (mean 35.7, ours 36) and the narrow ones 21 to 32 (mean 24.3, ours 24). Under the crown of each wide bump the line curls into a small loop that hangs from the edge, about 10 across from line middle to line middle (ours a white round of radius 5), the six within 7 degrees of exact sixths (ours on them, the first at the top). The printed line is about 3 wide and is the top of the loop as well, so one line parts the loop's white from the outside; ours leaves 3 of ink above each white round. The print is in outline; ours fills the disc. The printed bumps differ from one another; ours are two circles, of radius 41 standing 55 out and of radius 25 standing 71 out, at exact sixths.",
  construction: {
    en: "A whole disc whose edge rises and falls in twelve round bumps, a wide one and a narrow one in turn. Every bump is a circle that reaches the layout circle. Just under the crown of each wide bump a small round is left white. One unit, a wide bump with half a narrow bump either side, is built in full and set round the centre a sixth of a turn apart, clockwise, six in all.",
    ja: "外の縁に大小の丸い山がかわるがわる十二個並ぶ、中まで塗った円です。山はどれも一つの円で、外の円に届きます。大きい山のいただきのすぐ内側に、小さな丸を一つずつ白く抜きます。大きい山一つと、その両側の小さい山の半分ずつを一組として作図し、時計回りに60度ずつまわして、全部で六組を並べます。",
  },
  build: maruYukiwaBuild,
});

export const yamataniNoYukiwa = defineCrest({
  id: "yamatani-no-yukiwa",
  name: { en: "Mountain-and-valley snow ring", ja: "山谷の雪輪" },
  reading: "やまたにのゆきわ",
  romaji: "yamatani no yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["山谷のゆきわ"],
  source: { ...SHINSEN_MONCHO, frame: 41, place: { en: "left page, first row, second column from the right: 山谷のゆきわ", ja: "左頁、一段目、右から二列目「山谷のゆきわ」" }, read: "2026-12-22", measured: true },
  measured:
    "From the cell, with the end teeth of the five leaves that stand clear of the cell's top border taken as 96 units from the middle (1.62 pixels to a unit). The cell is printed in outline and is read as the package reads its outline cells: the star and the leaves black and the printed lines between them white lines. The six four-sided areas shut in between two leaves and a point of the star are left as ground, since their sides are only the leaves' own edges. The star is six lozenges about the middle: its notches stand 25 to 27.5 out (ours 26), at the top, the bottom and every sixth, and its points 44 to 46.5 out (ours 45, the notch times the square root of 3, so that each lozenge is true). A leaf is read across and out from the middle along its own line, as the mean of the two sides of the five clear leaves: the corner above the foot 13 across and 50 out; the first tooth 33 across and 55 out, which is on the line between two leaves, where it meets the next leaf's first tooth (ours 64.5 from the middle on that line); a hollow 15 across and 66 out; the second tooth 34 across and 76 out; a hollow 12 across and 80.5 out; the end tooth 25 across and 93 out; and the notch in the end 87 out. The leaves differ widely in the print: a tooth stands up to 9 across and 6 out from the mean, a leaf's own line up to 10 degrees from its sixth, the top leaf is pressed under the cell's border and ends 8 short, and the edges are a little hollow where ours are ruled straight. Ours is one leaf at exact sixths. The printed lines are about 2 wide, as our white lines are.",
  construction: {
    en: "Strike the layout circle and a small circle about the centre, and step the compass round the small circle from the top to mark the star's six notches. Rule the lines from the centre through the marks: they part the star's six lozenges, which stand a white line apart. The lines through neighbouring marks cross at the star's six points. In each notch stands a leaf of ruled lines. Its foot fills the notch, a white line off the star, and narrows from the star's points to a corner on either side. Beyond the corners three teeth stand out on each side with a hollow between one and the next: the first meets the first tooth of the next leaf on the line between the two leaves, the second stands furthest out to the side, and the two end teeth stand on the layout circle with a notch between them. The areas shut in between two leaves and a point of the star stay white. The six leaves are one leaf at each sixth of a turn.",
    ja: "外の円と、中心のまわりの小さい円を描き、コンパスを同じ幅のまま、小さい円の上をいちばん上から進めて、星の六つのくぼみに印をつけます。中心から印を通る線を引きます。この線が六つの菱を分け、菱と菱の間は白い線にします。となり合う印を通る線が交わるところが、星の六つの先です。くぼみごとに、定規の線だけで作る葉を一枚立てます。葉の足はくぼみを埋め、星との間に白い線を一本残して、星の先から左右の角へ向かって細くなります。角から先は、左右に歯を三つずつ出し、歯と歯の間をへこませます。一つ目の歯は、となりの葉の一つ目の歯と、二枚の葉の間の線の上で出会います。二つ目の歯はいちばん横に張り出し、先の二つの歯は外の円の上にあって、間に切れ込みがあります。二枚の葉と星の先に囲まれたところは白く残します。六枚の葉は同じ形で、6分の1回転ずつ回したところに置きます。",
  },
  build: yamataniNoYukiwaBuild,
});
