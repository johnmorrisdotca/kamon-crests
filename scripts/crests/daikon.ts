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
    en: "Frame 24 gives the three fruits their pointed calyxes and the upright stem its closed, notched buds. The stem ends turn into open spirals.",
    ja: "24コマの図に合わせて三つの実のへたを尖らせ、茎の閉じたつぼみに切れ込みを入れました。枝先は開いた渦巻きです。",
  },
  measured: "Frame 24, in crop pixels. The front fruit is about 110 pixels wide and reaches y = 301. The mirrored side feet average the roughly 8-pixel difference in the print. The central joint is about 40 pixels across and the top bud about 46. The curls are 4–5 pixels wide and the scale is 0.587 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, first row, fourth column from the right: なすびきり", ja: "右頁、一段目、右から四列目「なすびきり」" }, read: "2026-12-09", measured: true },
  build: nasuKiriBuild,
});
