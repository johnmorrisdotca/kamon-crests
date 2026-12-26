import { MEIJI_MONCHO } from "./books.ts";
import { nebikiNirinKakitsubataBuild } from "./drawn/nebiki-nirin-kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const nebikiNirinKakitsubata = defineCrest({
  id: "nebiki-nirin-kakitsubata",
  name: { en: "Uprooted iris (no fan)", ja: "根引き杜若（扇なし）" },
  reading: "ねびきかきつばたおうぎなし",
  romaji: "nebiki kakitsubata, ōgi nashi",
  frame: "none",
  motifs: [{ motif: "rock-iris", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["根引杜若"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "left page, first row, first column from the right: 根引杜若", ja: "左頁、一段目、右から一列目「根引杜若」" }, read: "2026-12-26", measured: true },
  measured: "Frame 20, about 1.8 print pixels per unit. The plant is 190 units across and about 145 high. The five long blades and the shorter central blade have separate lengths and bends. The left flower has two rounded side petals with small folds and no fan of fingers. Its two small tips and the folded right flower follow the print. The root and the two leaves curving to the left are joined in the print. The gaps at the root separate these blades. The leftmost blade reaches the cell rule.",
  construction: {
    en: "A broad root curves down to the right. Two stalks rise from it. The flower on the left has a heart-shaped petal between two round petals. The flower on the right is half closed. Two blades sweep left, one rises diagonally behind the open flower, one stands between the stalks and two spread to the right.",
    ja: "太い根が右下へ曲がり、そこから二本の茎が立ちます。左の花は丸い花びら二枚の間にハート形の花びらを置き、右の花は半開きです。葉は二枚が左へ流れ、一枚が開いた花の後ろを斜めに上がり、一枚が茎の間に立ち、二枚が右へ広がります。",
  },
  build: nebikiNirinKakitsubataBuild,
});
