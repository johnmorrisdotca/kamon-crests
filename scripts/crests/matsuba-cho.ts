import { SHINSEN_MONCHO } from "./books.ts";
import { matsubaChoBuild } from "./traced/matsuba-cho.ts";
import { defineCrest } from "./util.ts";

export const matsubaCho = defineCrest({
  id: "matsuba-cho",
  name: { en: "Pine-needle butterfly", ja: "松葉蝶" },
  reading: "まつばちょう",
  romaji: "matsuba cho",
  frame: "none",
  motifs: [{ motif: "pine", count: 5, arrangement: "crossed" }],
  families: [],
  aliases: ["松ばてふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "right page, fourth row, fourth column from the right: 松ばてふ", ja: "右頁、四段目、右から四列目「松ばてふ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Five pairs of pine needles make a butterfly seen from the side. The largest pair spreads from the upper left and bends back on itself round the two upper wings, one pair hangs at the right and one lies at the foot, a bent pair at the lower right crosses both, and a small pair makes the head. Four single lines, each as thick as a printed line, mark the inner edges of the wings. Nothing repeats, so nothing is mirrored. The needles cross in black blots in the print; here the bent pair lies in front and the others are cut by a thin white line. A small spur on one of the single lines is left out as a slip of the block.",
  construction: {
    en: "Draw each pair of needles as two slim curved blades that meet in a forked sheath. Bend the largest pair back round the outside for the two upper wings, and set a small pair inside it for the head. Put one pair at the right and one at the foot, and lay a bent pair across them. Mark the inner edges of the wings with four single curves.",
    ja: "松葉を一組ずつ、二本の細く曲がった葉と、先が分かれたはかまで描きます。いちばん大きい一組は外側へ折り返して上の二枚の羽とし、その内側に小さい一組を置いて頭にします。右と下に一組ずつ置き、折れた一組をその手前に重ねます。羽の内側のふちは、四本の曲線で示します。",
  },
  build: matsubaChoBuild,
});
