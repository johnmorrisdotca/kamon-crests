import { SHINSEN_MONCHO } from "./books.ts";
import { tsunotateKabutoBuild } from "./traced/tsunotate-kabuto.ts";
import { defineCrest } from "./util.ts";

export const tsunotateKabuto = defineCrest({
  id: "tsunotate-kabuto",
  name: { en: "Helmet with antlers", ja: "角立て兜" },
  reading: "つのたてかぶと",
  romaji: "tsunotate kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }, { motif: "horn", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["つの立かぶと"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 19,
    place: { en: "left page, first row, third column from the right: つの立かぶと", ja: "左頁、一段目、右から三列目「つの立かぶと」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "A samurai helmet seen a little from one side, so nothing is mirrored: a round bowl drawn up to a peak at the back, two deer antlers of four tines each, an eye-shaped plate on the brow, two turned-back side pieces with a stud in each, and a neck guard of three laced rows with a solid foot on either side. The laces of the print run together in places; here each row has evenly spaced white slits, seven in each row on the left and nine, eleven and twelve on the right, close to the printed counts. The small round marks are white dots, and the tick marks where the antlers fork are left out.",
  construction: {
    en: "Draw the two antlers and the brow plate first, with the side pieces and their studs. Set the bowl behind them, and cut it back by a thin white line. Then draw the neck guard on each side in three curved rows with a solid foot, and open each row with even white slits for the laces.",
    ja: "まず二本の角と額の飾り、鋲の付いた左右の吹き返しを描きます。その後ろに鉢を置き、細い白い線の幅だけ切ります。左右のしころは曲がった三段に描き、下に黒いふちを付け、各段に糸の目を白く等間隔に抜きます。",
  },
  build: tsunotateKabutoBuild,
});
