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
    en: "Two tapered roots sweep round the lower half, their shoulders opening outward and their tips almost meeting. The roots are exact mirror images. Above them the left and right leaf veins follow different curves, with a pointed blade spreading at the top. The printed foliage is read as a solid crown parted by white veins.",
    ja: "下半分を二つの細長い根が囲み、肩は外へ開き、下の先は少し離れます。根は左右対称です。その上の葉脈は左右で弧が異なり、上端には先のとがった葉が広がります。紋帳の葉の部分は黒くぬり、葉脈を白いすき間で表します。",
  },
  measured: "Frame 20 at the centres of the ink lines. The crescent-shaped roots meet near crop (175, 314) and are about 306 pixels apart at their shoulders, crop y = 151 to 156. The drawing centres their lower points on either side of a 4-pixel slit and uses matching roots, with a 5-pixel separation below the leaf crown at the shoulders. The left and right foliage spreads are read independently. The ordinary vein gaps are 4 pixels and the taller central vein is 4.5 pixels, where the print varies from about 3 to 5. The drawing uses 0.603 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 20, place: { en: "left page, third row, fourth column from the right: ワリだいこん", ja: "左頁、三段目、右から四列目「ワリだいこん」" }, read: "2026-12-09", measured: true },
  build: wariDaikonBuild,
});
