import { MEIJI_MONCHO } from "./books.ts";
import { uraZakuraBuild } from "./drawn/ura-zakura.ts";
import { defineCrest } from "./util.ts";

export const uraZakura = defineCrest({
  id: "ura-zakura",
  name: { en: "Back of a cherry blossom", ja: "裏桜" },
  reading: "うらざくら",
  romaji: "ura zakura",
  frame: "none",
  motifs: [{ motif: "cherry", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["うらさくら"],
  source: { ...MEIJI_MONCHO, frame: 38, place: { en: "left page, second row, second column from the right: うらさくら", ja: "左頁、二段目、右から二列目「うらさくら」" }, read: "2026-12-26", measured: true },
  measured: "Frame 38, about 1.7 print pixels to the unit. The five shoulders fall 74 to 81 from the centre and the notches 81 to 87, equalized at 77 and 84. The calyx spans 88. Its paired points are reflected and the stalk bends to the right. The one outline is the edge of the solid flower. The lines of the calyx and stalk are white.",
  construction: {
    en: "A cherry blossom seen from behind. Five petals with notched tips surround a five-pointed calyx. A short stalk bends down to the right.",
    ja: "桜の花を裏から見た形です。先に切れ込みのある花びら五枚が、五つの先を持つがくを囲みます。短い茎が右下へ曲がります。",
  },
  build: uraZakuraBuild,
});
