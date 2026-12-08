import { SHINSEN_MONCHO } from "./books.ts";
import { taishoEboshiBuild } from "./drawn/taisho-eboshi.ts";
import { defineCrest } from "./util.ts";

export const taishoEboshi = defineCrest({
  id: "taisho-eboshi",
  name: { en: "General's court cap", ja: "大将烏帽子" },
  reading: "たいしょうえぼし",
  romaji: "taishō eboshi",
  frame: "none",
  motifs: [{ motif: "eboshi-cap", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["大将えぼし", "taisho eboshi", "taishou eboshi", "commander's cap"],
  note: {
    en: "The folded crown leans to one side. The loops and unequal tassels follow the book's cell.",
    ja: "折った頭は片側に傾きます。紐の輪と左右で形の違う房は紋帳の図に合わせました。",
  },
  construction: {
    en: "The crown rises from a bowed band and folds forward into a rounded tip. The fold and its seam are separate lines of paper. Under the band, four curved cords overlap with narrow partings at the crossings and end in separately shaped tassels.",
    ja: "弓なりの帯から帽子が立ち上がり、前に折れた先が丸くなります。折り目と縫い目は白いすき間で分けます。帯の下では四本の紐が弧を描いて重なり、交わるところに細いすき間を残し、左右で形の違う房につながります。",
  },
  measured: "Frame 43 at the middle of the printed lines. The cap runs from crop x = 51 to 299 and reaches y = 13. Its bowed band runs from about crop (51, 174) to (261, 176) and is roughly 10 to 23 pixels deep, depending on where it is measured. The folded tip is read between crop (183, 59) and (260, 113), and the seam under it is drawn 3.2 pixels wide. The four runs are 8 to 9 pixels wide; the white left at crossings is 2 pixels on either side. The larger left tassel ends near y = 280, and the right tassel reaches y = 135. The drawing uses 0.55 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, first row, first column from the right: 大将えぼし", ja: "右頁、一段目、右から一列目「大将えぼし」" }, read: "2026-12-09", measured: true },
  build: taishoEboshiBuild,
});
