import { SHINSEN_MONCHO } from "./books.ts";
import { chuMukaiZuruBuild } from "./drawn/chu-mukai-zuru.ts";
import { chukageTsuruNoMaruBuild } from "./drawn/chukage-tsuru-no-maru.ts";
import { kokumochiMitsuZuruBuild } from "./drawn/kokumochi-mitsu-zuru.ts";
import { mukaiZuruBuild } from "./drawn/mukai-zuru.ts";
import { tobiZuruBuild } from "./drawn/tobi-zuru.ts";
import { tsuruBishiBuild } from "./drawn/tsuru-bishi.ts";
import { defineCrest } from "./util.ts";

export const tobiZuru = defineCrest({
  id: "tobi-zuru",
  name: { en: "Flying crane", ja: "飛び鶴" },
  reading: "とびづる",
  romaji: "tobi zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["飛鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, third row, second column from the right: 飛鶴", ja: "右頁、三段目、右から二列目「飛鶴」" },
    read: "2026-11-28",
    measured: true,
  },
  measured: "The span, wing notches, beak and branching toes were set from the same 1892 cell, using its centre at (164, 174) and 0.56 page units per scan pixel. The two wings are exact mirrors. The pointed tail feathers and the chest are placed from the printed overlap, with the crane's head below and to the left.",
  construction: {
    en: "Spread matching wings around the layered breast. Above it, fan pointed tail feathers and extend two curved legs. Cut the feather divisions in one paper width.",
    ja: "重ねた胸の羽の両側に同じ形の翼を広げます。その上に先のとがった尾羽を開き、曲がった足を二本伸ばします。羽のすき間は同じ幅です。",
  },
  placementBuild: { module: new URL("./drawn/tobi-zuru.ts", import.meta.url), export: "tobiZuruBuild" },
  build: tobiZuruBuild,
});

export const chuMukaiZuru = defineCrest({
  id: "chu-mukai-zuru",
  name: { en: "Medium facing cranes", ja: "中向かい鶴" },
  reading: "ちゅうむかいづる",
  romaji: "chū mukaizuru",
  frame: "ring-thin",
  motifs: [{ motif: "crane", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["中向ひ鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "left page, second row, fourth column from the right, 中向ひ鶴", ja: "左頁、二段目、右から四列目「中向ひ鶴」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "The ring is 314 pixels across and 305 down in the 21 L2 C4 cell, with 14 pixels between the middles of its two printed lines. Ours is round, at the mean of the two. The crowns, the bills that meet on the centre line, the breast fronts, the long feathers inside the opening and the tail points are measured in the same cell, as the mean of its two birds. Exact reflection places the second crane.",
  construction: {
    en: "Open white feather lines along the shoulders and breasts of two cranes inside a ring. Let the two stout bills hang together on the centre line, lay a long pointed feather inside each side of the opening, and bring the two tail points together above the ring.",
    ja: "輪の中に鶴を二羽置き、肩と胸の羽に白い筋を入れます。太いくちばしをまん中で下へ合わせます。あいた所の両側に、先のとがった長い羽を一枚ずつ添え、二つの尾の先を輪の上で向かい合わせます。",
  },
  placementBuild: { module: new URL("./drawn/chu-mukai-zuru.ts", import.meta.url), export: "chuMukaiZuruBuild" },
  build: chuMukaiZuruBuild,
});

export const chukageTsuruNoMaru = defineCrest({
  id: "chukage-tsuru-no-maru",
  name: { en: "Mid-shadow crane in a circle", ja: "中陰鶴の丸" },
  reading: "ちゅうかげづるのまる",
  romaji: "chūkage zuru no maru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["中陰つるの丸"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "left page, fourth row, fourth column from the right: 中陰つるの丸", ja: "左頁、四段目、右から四列目「中陰つるの丸」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "The outer line of the 21 L4 C4 cell is 316 pixels across and 308.5 down, and the band of the two wings is 17.5 pixels wide. Every outline is read from the middles of the cell's printed lines. The page prints every circle about 2% wider than tall, so the two directions are scaled apart and the ring is round.",
  construction: {
    en: "Draw the crane as bands between its paired outlines. The two wings make the ring, and a feather hangs inside from each wing tip: a long one that curls under the bill, and a short one that meets the neck. The head looks left inside them, the neck runs down the right to the ring, and the pointed tail turns back to the left.",
    ja: "鶴を、二本の輪郭にはさまれた帯で描きます。二枚の翼が輪になり、翼の先から内側へ羽が一枚ずつ下がります。長い羽はくちばしの下へ回り、短い羽は首につきます。その中で頭は左を向き、首は右側を下って輪につき、先のとがった尾は左へ返ります。",
  },
  placementBuild: { module: new URL("./drawn/chukage-tsuru-no-maru.ts", import.meta.url), export: "chukageTsuruNoMaruBuild" },
  build: chukageTsuruNoMaruBuild,
});

export const kokumochiMitsuZuru = defineCrest({
  id: "kokumochi-mitsu-zuru",
  name: { en: "Three cranes on a black disc", ja: "石持ち三つ鶴" },
  reading: "こくもちみつづる",
  romaji: "kokumochi mitsu zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["石もち三ッつる", "石持三つ鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, fourth row, second column from the right: 石もち三ッつる", ja: "右頁、四段目、右から二列目「石もち三ッつる」" },
    read: "2026-12-22",
    measured: true,
  },
  measured:
    "The 1892 crest book's 石もち三ッつる (frame 22, right page, row 4, second column from the right), printed in outline. Its disc is 314 pixels across at the outside of its printed line, 0.61 of a unit to the pixel. 石持ち is a black disc with the crest left white on it, as the package's other 石持ち crests have it, so the ground between the birds is ink, the birds are paper, and each printed line inside a bird is a black line 2 wide; the rim is 2.4 wide. The print's three birds are not one bird turned: turned onto each other their heads sit up to 20 pixels apart, and the top bird's neck hangs about 25 pixels nearer the centre than the others'. One bird is drawn from the mean of the three and turned twice by a third of a turn. Its places, in pixels from the centre with its tail at the top: the eye at (-69, 52), the bill's point at (-106, 17), the corner under the left wing's tip at (-122, 61), the root of the neck at (-22, 80) and the far end of the breast at (32, 80). The head is a circle 19 in radius. The feathers are regular where the print's are uneven: seven long feathers on the left wing and six on the right, a second rank, and bowed lines for the scales beside the tail. The print's sprigs are black marks on paper; here they are white on the black ground, a stem with four twigs. The print hatches the bills; here each is white with a black line for the mouth.",
  construction: {
    en: "A black disc with three cranes left white on it, each the one before turned a third of the way round. A bird's tail is at the rim, with a wing spread on either side as far as the next bird's. The neck curves in from the breast, and the bill holds a sprig. The ground between the three necks is black. The eye is a black ring about a dot, and the cheek, the mouth, the stripe down the neck and every feather line are black. Each wing has a column of scales beside the tail, a second rank, and long feathers that run out to the rim.",
    ja: "黒い丸の中に、三羽の鶴を白く抜きます。一羽を描き、三分の一ずつ回して三羽にします。尾は縁にあり、翼は両側へ、となりの鶴の翼まで広がります。首は胸から内側へ曲がり、くちばしに小枝をくわえます。三羽の首の間は黒地です。目は黒い輪と点で、頬、口、首の筋、羽の線はすべて黒です。翼は、尾のそばのうろこの列、次の列、縁までのびる長い羽の順に並びます。",
  },
  placementBuild: { module: new URL("./drawn/kokumochi-mitsu-zuru.ts", import.meta.url), export: "kokumochiMitsuZuruBuild" },
  build: kokumochiMitsuZuruBuild,
});

export const mukaiZuru = defineCrest({
  id: "mukai-zuru",
  name: { en: "Facing cranes", ja: "向かい鶴" },
  reading: "むかいづる",
  romaji: "mukaizuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["向ひ鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, first row, second column from the right, 向ひ鶴", ja: "右頁、一段目、右から二列目「向ひ鶴」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "The disc is 322 pixels across and 305 down in the 22 R1 C2 cell, and the line the two bills meet on stands about 10 pixels right of its middle. Ours is round, and the two birds mirror each other about its middle. The heads, the bills, the line down each throat with its turn at the bottom, the breast fronts and the kite between the breasts and the crossed tails are measured in the cell; the breast fronts are the mean of its two birds, the throat line is the left bird's. The wing feathers are stations read in the same cell. Exact reflection places the second crane.",
  construction: {
    en: "Two cranes face each other in a disc, their raised wings filling it to the edge. The heads stand in a white arch between the wings and the bills meet on the centre line, holding a sprig. A white line runs down each throat and turns back at the bottom. The breasts bow towards each other, and below them a white kite opens down to the tails, which cross at the bottom. White lines mark the feathers.",
    ja: "丸の中で二羽の鶴が向かい合い、上げた翼が丸のふちまで広がります。翼の間の白いあきに頭を置き、くちばしをまん中で合わせて小枝をくわえます。のどから下へ白い筋を一本引き、下で折り返します。胸はたがいにふくらみ、その下に白いひし形があいて、いちばん下で尾が交わります。羽は白い筋で分けます。",
  },
  placementBuild: { module: new URL("./drawn/mukai-zuru.ts", import.meta.url), export: "mukaiZuruBuild" },
  build: mukaiZuruBuild,
});

export const tsuruBishi = defineCrest({
  id: "tsuru-bishi",
  name: { en: "Crane lozenge", ja: "鶴菱" },
  reading: "つるびし",
  romaji: "tsuru bishi",
  frame: "none",
  motifs: [{ motif: "crane", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["鶴びし"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, first row, third column from the right, 鶴びし", ja: "右頁、一段目、右から三列目「鶴びし」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "The lozenge is 315 pixels from side point to side point and 278 from top to bottom in the 22 R1 C3 cell. The four wing fields are the wing part measured in this cell. The heads, the eyes, the bills, the mouth lines and the line the two birds share through the centre are measured in the cell, as the mean of its two birds; the white lines are as wide as the cell's printed lines. The scales and the long feathers in the two points are set out evenly, not read one by one. An exact half turn places the second crane.",
  construction: {
    en: "Two cranes fill a lozenge, one the other turned half way round. Each body fills one point, with rows of scales and long feathers at the tip, and its wings spread down both sides in curved bands. The two heads lie in the white field across the middle, one facing left and one right, each bill pointing into the space beside the other bird's neck. A ruled border closes the lozenge.",
    ja: "菱の中に鶴を二羽入れます。一羽はもう一羽を半回転させたものです。体は上と下の角を埋め、うろこを段に並べて、先に長い羽を入れます。翼は弧の帯にして両側へ広げます。まん中の白いあきに頭を二つ置き、一つは左、一つは右を向かせて、くちばしを相手の首の横へのばします。まわりを菱の線で囲みます。",
  },
  placementBuild: { module: new URL("./drawn/tsuru-bishi.ts", import.meta.url), export: "tsuruBishiBuild" },
  build: tsuruBishiBuild,
});
