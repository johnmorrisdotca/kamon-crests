import { SHINSEN_MONCHO } from "./books.ts";
import { amaryoNoMaruBuild } from "./traced/amaryo-no-maru.ts";
import type { CrestDef } from "./types.ts";

export const amaryoNoMaru: CrestDef = {
  id: "amaryo-no-maru",
  name: { en: "Rain dragon in a circle", ja: "雨竜の丸" },
  reading: "あまりょうのまる",
  romaji: "amaryō no maru",
  frame: "none",
  motifs: [{ motif: "dragon", count: 1, arrangement: "single" }],
  families: [],
  searchAliases: [{ en: "amaryu", ja: "雨龍" }, { en: "amaryo", ja: "あまりゅう" }],
  construction: {
    en: "The printed coil spans about 302 pixels. Smooth the uneven edges of the coil, the head and its narrow mane ribs, clean isolated ink flecks, then centre the drawing on the 200-unit page at 94 units per 153 scan pixels.",
    ja: "紋帳の図は幅約302ピクセルです。丸く巻いた胴、頭、たてがみの細い筋の輪郭を整えて小さな汚れを取り、原図の153ピクセルを94単位として、200単位の画面の中央に置きます。",
  },
  note: {
    en: "The dragon coils.",
    ja: "竜が丸く巻きます。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 14,
    place: { en: "right page, second row, first column from the right: 雨りやう丸", ja: "右頁二段目右から一列目「雨りやう丸」" },
    read: "2026-12-09",
    vectorised: true,
  },
  build: amaryoNoMaruBuild,
};
