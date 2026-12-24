import { SHINSEN_MONCHO } from "./books.ts";
import { mukaiBizenChoBuild } from "./traced/mukai-bizen-cho.ts";
import { defineCrest } from "./util.ts";

export const mukaiBizenCho = defineCrest({
  id: "mukai-bizen-cho",
  name: { en: "Facing Bizen butterflies", ja: "向かい備前蝶" },
  reading: "むかいびぜんちょう",
  romaji: "mukai bizen chō",
  frame: "none",
  motifs: [{ motif: "butterfly", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひ備前てふ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 33,
    place: { en: "left page, fourth row, fourth column from the right: むかひ備前てふ", ja: "左頁、四段目、右から四列目「むかひ備前てふ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Traced from the middle of the printed lines, about 0.61 units to a pixel of the full-size scan, and smoothed. The print leans about 3 degrees and its two butterflies differ by up to 9 units; the crest is drawn upright, as the average of the two, mirrored about its middle line. Where they disagree in kind: the lower wing has the two notches and four dots both share, at sizes between the two; every eye is a ring round a dot, which only the left print has; and the fold line on the right butterfly's small rear wing is left out, because the left has none. Open line ends are closed.",
  construction: {
    en: "Two butterflies in profile stand face to face. Each lifts a tall upper wing that reaches the top of the crest, with one feeler rising straight along its inner edge and the other running out below it to a curl. Behind are a hindwing with a broad border, its ribs marking off two panels above the outer feeler and three below it, and a small notched wing. Below hangs a lower wing with two notches and four white dots. The curled tongues almost meet in the middle, and a pair of forelegs joins the two bodies.",
    ja: "横から見た二羽の蝶が向かい合います。どちらも、紋の上まで届く高い羽を一枚立てます。触角は、一本が羽の内側の縁に沿ってまっすぐ上がり、もう一本が羽の下を外へのびて先を巻きます。その後ろには、幅の広い縁を付けた羽があり、筋で、外の触角の上に二つ、下に三つに区切られます。切れ込みのある小さな羽もあります。下には、切れ込みが二つと白い点が四つある羽が垂れます。巻いた舌は中央で触れそうに近づき、前脚が二匹の胴をつなぎます。",
  },
  build: mukaiBizenChoBuild,
});
