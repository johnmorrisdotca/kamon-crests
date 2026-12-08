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
