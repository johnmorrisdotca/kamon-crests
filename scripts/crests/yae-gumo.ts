import { SHINSEN_MONCHO } from "./books.ts";
import { yaeGumoBuild } from "./traced/yae-gumo.ts";
import { defineCrest } from "./util.ts";

export const yaeGumo = defineCrest({
  id: "yae-gumo",
  name: { en: "Layered clouds", ja: "八重雲" },
  reading: "やえぐも",
  romaji: "yae gumo",
  frame: "none",
  motifs: [{ motif: "cloud", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["八重くも"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 27,
    place: {
      en: "right page, fourth row, third column from the right: 八重くも",
      ja: "右頁、四段目、右から三列目「八重くも」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Five scalloped cloud banks lap one over the next round the circle, with a scrolling rosette of smaller cloud on top of them in the middle.",
    ja: "波打つ縁の雲五つが、順にとなりへ重なりながら円く並びます。その真ん中の上に、渦を巻く小さな雲を重ねます。",
  },
  measured: "The bank's edge and lip are the mean of the cell's five, turned by exact fifths and lapped as printed, each over the next one anticlockwise. The fold and streaks are those of the upper bank, set at the middle of the bank as in the others. The printed lines are white lines 2.4 units wide on their centres. Several small breaks in the rosette's lines are closed, among them the one in the short line at the right of its heart, which runs on to the long line below it as printed and stands about 1 unit further in from the line outside it.",
  note: {
    en: "The five banks of 八重くも are the same part drawn five times by hand, each with four scallops, a lip along its edge, a small fold and three streaks. The rosette is not a repeat and stands as the cell has it, a little left of the middle, with its scrolled heart and the smaller fold under its foot.",
    ja: "「八重くも」の五つの雲は、同じ形を手で五回描いたものです。どれも四つのふくらみ、縁に沿った細い帯、小さな折り返し、三本のすじを持ちます。中央の渦はくり返しではないので、図のとおり中心より少し左に置き、巻いた芯と下の小さな折り返しも残しました。",
  },
  build: yaeGumoBuild,
});
