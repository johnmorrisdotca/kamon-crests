import { chigaiHabokiBuild } from "./drawn/chigai-haboki.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const chigaiHaboki = defineCrest({
  id: "chigai-haboki",
  name: { en: "Crossed feather brushes", ja: "違い羽箒" },
  reading: "ちがいはぼうき",
  romaji: "chigai habōki",
  frame: "none",
  motifs: [{ motif: "feather-brush", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["ちがひはほうき"],
  source: { ...cell(7, "left page, third row, fourth column from the right: ちがひはほうき", "左頁、三段目、右から四列目「ちがひはほうき」"), read: "2026-12-23" },
  measured: "Read with half the width of the print at 84 units and drawn at 0.93 of that, so the farthest feather tip stands at 96. The brush in front is printed whole; its marks are the mean of that brush and of the visible parts of the one behind, mirrored, and the brush behind is its exact mirror. The two printed brushes differ by up to 8 units. The cords at the foot are partly blotted; each is drawn as one loop beside the knob and two loose ends of one width. The knobs are true circles of 8.2 units before scaling.",
  construction: {
    en: "Two feather brushes cross like an X, handles down, each the mirror image of the other. Each brush has a bent handle in two parts, two rows of short round-tipped feathers and six long feathers that fan outward. The brush whose feathers open to the right lies in front, with a white line round it. A round knob ends each handle, and a cord makes one small loop beside it and runs inward in two loose ends.",
    ja: "柄を下にした羽箒を二本、たがいに左右を逆にして、Xの字に交差させます。羽箒は、二つに分かれた曲がった柄と、先の丸い短い羽二列と、外へ広がる長い羽六枚からなります。羽が右へ開くほうを手前に置き、まわりを白い線で分けます。柄の端に丸い玉を付け、そのわきで紐が小さな輪を一つ作り、二本の端が内へのびます。",
  },
  build: chigaiHabokiBuild,
});
