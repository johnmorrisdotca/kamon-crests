import { SHINSEN_MONCHO } from "./books.ts";
import { itsutsuYukiwaBuild } from "./drawn/itsutsu-yukiwa.ts";
import { kokumochiYukiwaBuild } from "./drawn/kokumochi-yukiwa.ts";
import { hanagurumaYukiwaBuild } from "./drawn/hanaguruma-yukiwa.ts";
import { flowingSnow, harukazeSnow, iwakazeSnow, kumoSnow, springSnow, tsuraraSnow } from "./drawn/yukiwa-variants.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const hanagurumaYukiwa = defineCrest({
  id: "hanaguruma-yukiwa",
  name: { en: "Flower wheel snow ring", ja: "花車雪輪" },
  reading: "はなぐるまゆきわ",
  romaji: "hanaguruma yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  source: cell(41, "left page, second row, first column from the right: 花ぐるまゆきわ", "左頁、二段目、右から一列目「花ぐるまゆきわ」"),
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

export const kumoNoYukiwa = defineCrest({
  id: "kumo-no-yukiwa",
  name: { en: "Striped snow ring", ja: "くもの雪輪" },
  reading: "くものゆきわ",
  romaji: "kumo no yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  source: cell(41, "left page, row 4, first column from the right: くものゆきワ", "左頁、四段目、右から一列目「くものゆきワ」"),
  measured:
    "The print has three equal sectors in a circle about 310 pixels across, with about nineteen parallel hatches to a sector and a three-leaf cluster on the end of each of the three dividing rays. The drawing takes a spacing of 7.5 and a line weight of 3.2, with each ray ending 70 from the middle at a cluster of narrow lenses.",
  construction: {
    en: "Three straight rays divide the circle into thirds. Parallel bands run from the sloping edges of each sector to the outer circle. At the end of each ray stand three narrow compass lenses, with the middle one on the ray.",
    ja: "まっすぐな三本の線で円を三等分します。それぞれの区画の斜めの辺から外円まで、平行な帯を並べます。三本の線の先には細いレンズ形を三つずつ置き、真ん中のレンズ形を線の上にそろえます。",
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
