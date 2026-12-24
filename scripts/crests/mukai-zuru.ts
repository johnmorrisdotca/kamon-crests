import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/mukai-zuru.ts";
import { defineCrest } from "./util.ts";

export const mukaiZuru = defineCrest({
  id: "mukai-zuru",
  name: { en: "Facing cranes", ja: "向かい鶴" },
  reading: "むかいづる",
  romaji: "mukai zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["向ひ鶴", "対い鶴"],
  construction: {
    en: "Two cranes stand face to face and hold one small sprig between their bills. Their wings and tails cross at the top and the bottom and fill a circle.",
    ja: "二羽の鶴が向かい合い、くちばしで小さな枝を一本くわえます。翼の先と尾が上と下で交わり、全体で円を作ります。",
  },
  measured: "Vectorised from frame 22, right page, row 1, column 2. The left printed bird is drawn and mirrored exactly, where the two printed birds differ in their feathers and the right one stands a little lower. The print is about 4 percent wider than a circle and is evened to one. The dot below the sprig is left out. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 22, place: { en: "right page, first row, second column from the right: 向ひ鶴", ja: "右頁、一段目、右から二列目「向ひ鶴」" }, read: "2026-12-23", vectorised: true },
  build,
});
