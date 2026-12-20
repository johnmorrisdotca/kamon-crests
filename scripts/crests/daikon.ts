import { nasuKiriBuild } from "./drawn/nasu-kiri.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { wariDaikonBuild } from "./drawn/wari-daikon.ts";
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
    en: "The two roots are mirrored. The curved leaf veins keep the uneven layout of the print.",
    ja: "二つの根は左右対称です。葉脈の弧は紋帳の図に合わせ、左右を別々に描きます。",
  },
  construction: {
    en: "Frame 20 gives the mean shape for the mirrored roots. The divided crown keeps its open top blade and the short ribs in the lower-right fan.",
    ja: "20コマの二つの根の形を平均し、左右対称にしました。葉の上端は開き、右下の葉先には短い葉脈まで入れました。",
  },
  measured: "Frame 20, in crop pixels. The shoulder heights of 151 and 156 give an adopted y of 153, and both roots narrow toward a 4-pixel gap at the foot. Main ribs are 4 pixels wide and the short ribs 3.1 pixels. The scale is 0.603 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, fourth column from the right: ワリだいこん", ja: "左頁、三段目、右から四列目「ワリだいこん」" }, read: "2026-12-09", measured: true },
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
