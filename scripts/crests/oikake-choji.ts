import { SHINSEN_MONCHO } from "./books.ts";
import { oikakeChojiBuild } from "./traced/oikake-choji.ts";
import { defineCrest } from "./util.ts";

export const oikakeChoji = defineCrest({
  id: "oikake-choji",
  name: { en: "Chasing cloves", ja: "追いかけ丁子" },
  reading: "おいかけちょうじ",
  romaji: "oikake chōji",
  frame: "none",
  motifs: [{ motif: "clove", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["おひかけちやうじ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 12,
    place: { en: "right page, second row, third column from the right: おひかけちやうじ", ja: "右頁、二段目、右から三列目「おひかけちやうじ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Three cloves chase one another round the middle, each with a bent, pointed body and three round lobes at its head; a short line runs into every lobe. The three differ a little in the print, and one touches the next at the tip. Here one clove, averaged from the three, is repeated by exact thirds and stops a white line short of the next.",
  construction: {
    en: "Draw one clove: a round head that bends and narrows to a point, and three round lobes round the head, the middle one largest and in front. Cut a short white line into each lobe. Turn the clove by thirds so that each point runs to the back of the next.",
    ja: "丁子を一つ描きます。丸い頭から曲がりながら細く尖る形に、丸い花びらを三つ付け、中央の花びらを手前に大きく置きます。花びらには短い白い線を一本ずつ入れます。これを三分の一回転ずつ三つ並べ、先を次の丁子の背に向けます。",
  },
  build: oikakeChojiBuild,
});
