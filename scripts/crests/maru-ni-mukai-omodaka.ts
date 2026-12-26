import { MEIJI_MONCHO } from "./books.ts";
import { maruNiMukaiOmodakaBuild } from "./drawn/maru-ni-mukai-omodaka.ts";
import { defineCrest } from "./util.ts";

export const maruNiMukaiOmodaka = defineCrest({
  id: "maru-ni-mukai-omodaka",
  name: { en: "Facing arrowheads in a circle", ja: "丸に向かい沢瀉" },
  reading: "まるにむかいおもだか",
  romaji: "maru ni mukai omodaka",
  frame: "ring-medium",
  motifs: [{ motif: "sword-leaf", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["丸に向ひ沢だか"],
  source: { ...MEIJI_MONCHO, frame: 15, place: { en: "left page, first row, third column from the right: 丸に向ひ沢だか", ja: "左頁、一段目、右から三列目「丸に向ひ沢だか」" }, read: "2026-12-26", measured: true },
  measured: "Frame 15. The printed ring has a radius of about 155 pixels and a band 29 wide. The two leaves have a common tip and a short stalk each. Their joints stand 74 and 80 pixels from the axis. The halves are averaged and reflected with a narrow gap at the tips. The package's medium ring and white gap (rule 6) leave a little more room above the tips and below the stalks.",
  construction: {
    en: "Two arrowhead leaves face each other in a circle. Each has a white round joint, a vein running from top to bottom, a second vein pointing inwards and a short curved stalk.",
    ja: "輪の中で沢瀉の葉を二枚向かい合わせます。それぞれに白い丸を置き、上下に通る葉脈と内側へ伸びる葉脈を一本ずつ入れ、下に短い曲がった茎を添えます。",
  },
  build: maruNiMukaiOmodakaBuild,
});
