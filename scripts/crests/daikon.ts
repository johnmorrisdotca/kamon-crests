import { SHINSEN_MONCHO } from "./books.ts";
import { nasuKiriBuild } from "./drawn/nasu-kiri.ts";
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
    en: "Two tapered roots sweep round the lower half, their shoulders opening outward and their tips almost meeting. The roots are exact mirror images. Above them the left and right leaf veins follow different curves, with a pointed blade spreading at the top. The printed foliage is read as a solid crown parted by white veins.",
    ja: "下半分を二つの細長い根が囲み、肩は外へ開き、下の先は少し離れます。根は左右対称です。その上の葉脈は左右で弧が異なり、上端には先のとがった葉が広がります。紋帳の葉の部分は黒くぬり、葉脈を白いすき間で表します。",
  },
  measured: "Frame 20 at the centres of the ink lines. The crescent-shaped roots meet near crop (175, 314) and are about 306 pixels apart at their shoulders, crop y = 151 to 156. The drawing centres their lower points on either side of a 4-pixel slit and uses matching roots, with a 5-pixel separation below the leaf crown at the shoulders. The left and right foliage spreads are read independently. The ordinary vein gaps are 4 pixels and the taller central vein is 4.5 pixels, where the print varies from about 3 to 5. The drawing uses 0.603 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, fourth column from the right: ワリだいこん", ja: "左頁、三段目、右から四列目「ワリだいこん」" }, read: "2026-12-09", measured: true },
  build: wariDaikonBuild,
});

export const nasuKiri = defineCrest({
  id: "nasu-kiri",
  name: { en: "Cut eggplant", ja: "茄子切り" },
  reading: "なすびぎり",
  romaji: "nasubigiri",
  frame: "none",
  motifs: [{ motif: "eggplant", count: 3, arrangement: "stacked" }],
  families: [],
  aliases: ["なすびきり", "nasubi kiri", "aubergine"],
  note: {
    en: "The side fruits and shoots are mirror pairs. The front fruit keeps its wider, upright shape.",
    ja: "左右の実と枝は左右対称です。手前の実は、幅広く縦長の形を残しています。",
  },
  construction: {
    en: "Three rounded eggplants meet at a round joint, with the upright fruit overlapping the pair. Their leafy caps have three points and are parted from the fruit by a white gap. The upright stem carries a round bud and two pairs of smaller curled shoots. Two more curls rise above each side fruit.",
    ja: "丸い節の下に三つの茄子を置き、手前の縦長の実を左右の実に重ねます。先が三つに分かれたへたと実は、白いすき間で分けます。まっすぐな茎には丸いつぼみと、小さく巻く枝が二対つきます。左右の実の上にも二つずつ巻きがあります。",
  },
  measured: "Frame 24, in native crop pixels. The central joint is near (174, 154) and 40 pixels across. The upright fruit is about 119 wide at its broad end and reaches y = 301. The two side fruits reach x = 20 and x = 334 at their farthest points, and their feet differ by about 8 pixels in height. The drawing pairs the side fruits and stems about x = 175 and preserves the separately measured broad front fruit. The main bud is about 46 pixels wide. The print's fine stem lines are mostly 4–6 pixels wide and the drawing uses 4–5 for the curls. It uses 0.587 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 24, place: { en: "right page, first row, fourth column from the right: なすびきり", ja: "右頁、一段目、右から四列目「なすびきり」" }, read: "2026-12-09", measured: true },
  build: nasuKiriBuild,
});
