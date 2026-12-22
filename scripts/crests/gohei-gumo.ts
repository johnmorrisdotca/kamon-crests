import { SHINSEN_MONCHO } from "./books.ts";
import { goheiGumoBuild } from "./traced/gohei-gumo.ts";
import { defineCrest } from "./util.ts";

export const goheiGumo = defineCrest({
  id: "gohei-gumo",
  name: { en: "Gohei wand in clouds", ja: "御幣雲" },
  reading: "ごへいぐも",
  romaji: "gohei gumo",
  frame: "none",
  motifs: [{ motif: "cloud", count: 1, arrangement: "single" }, { motif: "hei", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["WAND"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 27,
    place: {
      en: "right page, third row, fourth column from the right: WAND",
      ja: "右頁、三段目、右から四列目「WAND」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "A gohei wand with two folded paper streamers leans out of a curl of cloud, inside a round bank of clouds with scrolls and streaks.",
    ja: "渦や、すじのある円い雲の中に、二本の紙垂を付けた御幣が、巻いた雲から斜めに立ち上がります。",
  },
  note: {
    en: "Every part comes from 御幣くも. The wand leans about 26 degrees to the right, as measured. Its staff, its five-sided head and the folds of its paper are ruled with straight edges: four folds hang on the left and four on the right, and the two sides differ as they do in the cell. The staff stands in a ring of cloud, drawn as a true circle. The cloud is not a repeat and keeps the cell's uneven scrolls and streaks, with the wobble of the cut lines smoothed. The printed lines are white lines 2.4 units wide on their centres. The outline is closed at the right and at the lower left, where the print leaves it open. Four hairline ticks that cross the narrow bands, and loose specks, are left out.",
    ja: "どの部分も「御幣くも」の図から取りました。御幣は、図で測ったとおり右へ約26度傾きます。串、五角形の頭、紙の折り目はまっすぐな線で引きました。紙垂は左右に四折りずつで、左右の形は図のとおりちがいます。串の根元は雲の輪の中に立ち、この輪は真円にしました。雲はくり返しではないので、不ぞろいな渦とすじを図のまま残し、彫りの細かなふるえだけをなめらかにしました。図の線の中心に幅2.4単位の白い線を入れました。輪郭は、図で開いている右側と左下を閉じました。細い帯を横切る短い線四本と、離れた点は除きました。",
  },
  build: goheiGumoBuild,
});
