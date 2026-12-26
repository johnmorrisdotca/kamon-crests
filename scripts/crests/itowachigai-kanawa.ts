import { MEIJI_MONCHO } from "./books.ts";
import { itowachigaiKanawaBuild } from "./drawn/itowachigai-kanawa.ts";
import { defineCrest } from "./util.ts";

export const itowachigaiKanawa = defineCrest({
  id: "itowachigai-kanawa",
  name: { en: "Three linked thin rings", ja: "糸輪違い金輪" },
  reading: "いとわちがいかなわ",
  romaji: "itowachigai kanawa",
  frame: "none",
  motifs: [{ motif: "linked-rings", count: 3, arrangement: "triangle" }],
  families: [],
  aliases: ["糸わ違金ハ"],
  source: { ...MEIJI_MONCHO, frame: 18, place: { en: "left page, first row, second column from the right: 糸わ違金ハ", ja: "左頁、一段目、右から二列目「糸わ違金ハ」" }, read: "2026-12-26", measured: true },
  measured: "The three outer diameters are about 176 pixels. The two lower centres are about 163 pixels apart, and the upper centre is about 117 pixels above them. The bands are about 14 pixels wide. In the print the lower pair nearly touch and the upper one overlaps both. The three rings are equalised, with the two lower centres level and the small lower overlap kept behind the left ring.",
  construction: {
    en: "Three thin rings form a triangle. The upper ring passes over the left ring at the outer crossing and under it near the middle. On the right it passes under and then over. The left ring covers the right where the two lower rings meet.",
    ja: "細い輪を三つ、三角形に組みます。上の輪は、左の輪の外側の交わりで上を、中央寄りで下を通ります。右の輪とは逆に交わります。下の二つの輪が重なる所では、左の輪が上にあります。",
  },
  build: itowachigaiKanawaBuild,
});
