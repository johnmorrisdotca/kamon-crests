import { SHINSEN_MONCHO } from "./books.ts";
import { wariDakiHaGikuBuild } from "./traced/wari-daki-ha-giku.ts";
import { defineCrest } from "./util.ts";

export const wariDakiHaGiku = defineCrest({
  id: "wari-daki-ha-giku",
  name: { en: "Chrysanthemum embraced by divided leaves", ja: "割り抱き葉菊" },
  reading: "わりだきはぎく",
  romaji: "wari-daki ha-giku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["わりだきはぎく"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 39,
    place: { en: "left page, second row, first column from the right: わりだきはぎく", ja: "左頁、二段目、右から一列目「わりだきはぎく」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.61 units to a pixel of the full-size scan, and smoothed. The two half leaves differ by up to 6 units in the print and are drawn as the average of the pair, mirrored, with the left stalk lying over the right one as printed. The point at the top of the right leaf's side lobe, which the left leaf does not have, is made round. The twelve petals are even and about 3 units shorter than in the print, so that a white line parts them from the stalks they touch there. A few loose specks are left out.",
  construction: {
    en: "One leaf, split down its middle, stands as two halves that lean together at the top and cross their stalks below. Each half has three round lobes with branching veins. A chrysanthemum of twelve petals sits in the space between them.",
    ja: "一枚の葉を縦に割った形の半分ずつの葉が、上で寄り合い、下で柄を交わらせて向かい合います。どちらも丸く三つに分かれ、筋が枝分かれします。間の空いた所に、十二枚の花びらの菊が一つ入ります。",
  },
  build: wariDakiHaGikuBuild,
});
