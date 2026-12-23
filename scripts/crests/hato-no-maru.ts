import { SHINSEN_MONCHO } from "./books.ts";
import { hatoNoMaruBuild } from "./traced/hato-no-maru.ts";
import { defineCrest } from "./util.ts";

export const hatoNoMaru = defineCrest({
  id: "hato-no-maru",
  name: { en: "Dove roundel", ja: "鳩の丸" },
  reading: "はとのまる",
  romaji: "hato no maru",
  frame: "none",
  motifs: [{ motif: "dove", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["はとの丸"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 8,
    place: { en: "right page, first row, third column from the right: はとの丸", ja: "右頁、一段目、右から三列目「はとの丸」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The roundel is about 288 pixels across in the cell. Each wing is drawn from its own side of the print, so the two are not mirror images. The rim is made one true circle. The printed lines become white cuts about 2 units wide. Small blotted spaces along the lower rim and under the neck are closed or left out, with a few loose specks between the lower feathers. The blotted eye is drawn as an even ring.",
  construction: {
    en: "A dove spreads its wings into a circle round its left-facing head and scalloped breast. The long flight feathers follow the rim, and the space round the head stays white.",
    ja: "鳩が翼を広げて円を作り、その中に左向きの頭と、うろこのような胸の羽を置きます。長い羽は円のふちに沿って曲がり、頭のまわりは白く残します。",
  },
  build: hatoNoMaruBuild,
});
