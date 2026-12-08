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
    en: "Frame 24 gives the three fruits their pointed calyxes and the upright stem its closed, notched buds. The stem ends turn into open spirals.",
    ja: "24コマの図に合わせて三つの実のへたを尖らせ、茎の閉じたつぼみに切れ込みを入れました。枝先は開いた渦巻きです。",
  },
  measured: "Frame 24, in crop pixels. The front fruit is about 110 pixels wide and reaches y = 301. The mirrored side feet average the roughly 8-pixel difference in the print. The central joint is about 40 pixels across and the top bud about 46. The curls are 4–5 pixels wide and the scale is 0.587 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, first row, fourth column from the right: なすびきり", ja: "右頁、一段目、右から四列目「なすびきり」" }, read: "2026-12-09", measured: true },
  build: nasuKiriBuild,
});
