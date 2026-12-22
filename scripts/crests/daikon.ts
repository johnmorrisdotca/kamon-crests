import { nasuKiriBuild } from "./drawn/nasu-kiri.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { wariDaikonBuild } from "./drawn/wari-daikon.ts";
import { chigaiDaikonBuild } from "./traced/chigai-daikon.ts";
import { defineCrest } from "./util.ts";

export const wariDaikon = defineCrest({
  id: "wari-daikon",
  name: { en: "Split daikon", ja: "割り大根" },
  reading: "わりだいこん",
  romaji: "wari daikon",
  frame: "none",
  motifs: [{ motif: "daikon", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["ワリだいこん", "split radish", "Japanese radish"],
  note: {
    en: "The two roots are mirror images about the upright through the middle of the circle. The leaves keep the uneven layout of the print: every line the cell draws in them is a white line, and those lines stop short of the round edge, which is the cell's circle.",
    ja: "二つの根は、円の中心を通る縦の線で左右対称です。葉は紋帳の図のとおり左右で違い、図にある葉の線はすべて白い線にしました。白い線は外の円の手前で止まります。",
  },
  construction: {
    en: "Frame 20's circle is the crest's round edge. The line between a root and the rest is the mean of the two printed roots, mirrored: a ruled line, an arc, a ruled line and an arc, each leaving the last without a bend. The ground between the roots is cut away up to the leaves. Each leaf line is read down its middle as arcs and ruled lines and cut 2 units wide, and the top blade stays open at its foot.",
    ja: "20コマの円がこの紋の外の形です。根とほかの部分を分ける線は、図の二つの根を平均して左右対称にしました。直線、弧、直線、弧を、折れ目なくつないだ線です。根の間は葉の下まで白く抜きました。葉の線は一本ずつ中心を読み、弧と直線にして幅2で抜きました。上の葉は下が開いたままです。",
  },
  measured: "Frame 20, in the pixels of the crop that starts at (240, 880). The circle's line is centred on (180.9, 173), 154.6 pixels out to its middle and 157.2 to its outer edge, so the scale is 0.611 page units per pixel. The two printed roots differ by up to 12 pixels near the foot; the adopted line is their mean, through (43, 165.6), (84.7, 197.5) and (103.7, 254), within 2 pixels of that mean. The printed lines are 4 to 5 pixels wide; the white lines are 2 units (3.3 pixels). Of the 4,210 pixels of leaf line, 4,162 are carried, in 214 runs of 224 arcs and ruled lines fitted within 1.2 pixels; 12 specks shorter than 5 pixels are left out. The leaf lines stop 1.5 units inside the edge, the weight of the printed circle.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, fourth column from the right: ワリだいこん", ja: "左頁、三段目、右から四列目「ワリだいこん」" }, read: "2026-12-21", measured: true },
  build: wariDaikonBuild,
});

export const nasuKiri = defineCrest({
  id: "nasu-kiri",
  name: { en: "Cut eggplant", ja: "茄子切り" },
  reading: "なすびきり",
  romaji: "nasubikiri",
  frame: "none",
  motifs: [{ motif: "eggplant", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["なすびぎり", "nasubigiri", "nasubi kiri", "aubergine"],
  note: {
    en: "The side fruits are mirror images. The upright fruit carries a pointed three-tip calyx.",
    ja: "左右の実は鏡写しです。手前の実のへたには三つの尖りがあります。",
  },
  construction: {
    en: "Frame 24 gives the three fruits their pointed calyxes. Each side bud on the upright stem is a circle and the two lines that touch it from a point on the stem, parted from its base by a white zigzag. Every tendril is a spiral struck in half turns of shrinking width. A side fruit's stalk forks into two spirals under one arch.",
    ja: "24コマの図に合わせて、三つの実のへたを尖らせました。茎の両わきのつぼみは、円と、茎の一点からその円に接する二本の線で描き、白いぎざぎざの線でつぼみと付け根を分けます。つるの渦巻きは、半周ごとに幅を小さくした円弧で描きます。左右の実の柄は二つの渦巻きに分かれ、その上に弧を一本かけます。",
  },
  measured: "Frame 24, in crop pixels. The front fruit is about 110 pixels wide and reaches y = 301. The mirrored side feet average the roughly 8-pixel difference in the print. The central joint is about 40 pixels across and the top bud about 46. Above the fruits every part is the mean of the print's left side and its mirrored right side, which differ by up to 8 pixels. The side bud's circle is centred at (135.5, 58) with radius 17, and its two lines meet on the stem at (171, 81.5). The stem spiral tops at (139, 92.5) and turns at radius 15, then 9.5. A side fruit's stalk forks at (68, 102.5) into an outer spiral that tops at (47, 96) and turns at radius 14.5, then 9, and an inner one that tops at (95.5, 83.5) and turns at radius 13, then 8.5; the arch over them passes through (66, 74.7). The printed line is about 4 pixels wide and is drawn at the thread weight, 2.4 units; the zigzag is 3.3 pixels wide. The scale is 0.587 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, first row, fourth column from the right: なすびきり", ja: "右頁、一段目、右から四列目「なすびきり」" }, read: "2026-12-21", measured: true },
  build: nasuKiriBuild,
});

export const chigaiDaikon = defineCrest({
  id: "chigai-daikon",
  name: { en: "Crossed daikon", ja: "違い大根" },
  reading: "ちがいだいこん",
  romaji: "chigai daikon",
  frame: "none",
  motifs: [{ motif: "daikon", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひ大根", "crossed radishes", "Japanese radish"],
  construction: {
    en: "Two daikon stand side by side with their leaves up and cross their roots at the foot. Each has a soft, wavy bunch of leaves with every vein a white line, two curved lines across the top of the root below the line where the leaves join it, and a long root that bends inward to a point. The inner leaf tips nearly touch above the middle. The left root lies over the right one, which is cut clear of it by a white line.",
    ja: "葉を上にした大根を二本ならべ、下で根を交差させます。どちらも、やわらかく波打つ葉のたばに、葉脈を一本ずつ白い線で入れ、葉の付け根の線の下、根の上のほうに曲がった線を二本入れ、長い根を内側へ曲げて先をとがらせます。内側の葉の先は、中央の上でほとんど触れ合います。左の根が右の根の上に重なり、右の根は白い線で切り離します。",
  },
  note: {
    en: "The cell ちがひ大根 prints the two radishes as outlines. The left one, whose root lies in front and is complete, is taken from the cell: its outline runs down the middle of the printed line and is filled, and the lines inside it are thinned to their middles and cut again as white lines 2 units wide. The two free edges of the root are each one smooth curve, within 2.2 pixels of the print. The right radish is the mirror image of the left about the upright through the middle, cut 2 units clear where it passes behind; the cell draws its leaves a little differently by hand. The radish is turned 2.6 degrees inward about the point where the roots cross, (413.8, 849.1), so that the two inner leaf tips stand 2 units apart as the cell's nearly touch; the cell leans only its right radish. The scale is 0.570 page units per pixel of the frame, about the point (413.8, 728.5).",
    ja: "「ちがひ大根」の図は二本の大根を輪郭線で描いています。根が手前にあって全体が見える左の一本を図から取りました。輪郭は図の線の中心をたどり、その内側を塗りつぶしました。内側の線は中心をたどり、幅2単位の白い線で描き直しました。根の二本のふちは、それぞれ一本のなめらかな曲線で、図との差は2.2ピクセル以内です。右の大根は、中心を通る縦の線で左を鏡写しにしたもので、後ろを通るところは2単位あけて切りました。図では右の葉は手描きで少し違います。大根は、根が交わる点 (413.8, 849.1) を中心に内側へ2.6度回しました。図では内側の葉の先がほとんど触れ合うので、二つの先の間を2単位にするためです。図で内側へ傾いているのは右の大根だけです。縮尺はコマの1ピクセルが0.570単位で、中心は (413.8, 728.5) です。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 20, read: "2026-12-22", vectorised: true,
    place: {
      en: "left page, second row, fourth column from the right: ちがひ大根",
      ja: "左頁、二段目、右から四列目「ちがひ大根」",
    },
  },
  build: chigaiDaikonBuild,
});
