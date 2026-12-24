import { SHINSEN_MONCHO } from "./books.ts";
import { hanareYukiwaBuild } from "./drawn/hanare-yukiwa.ts";
import { defineCrest } from "./util.ts";

export const hanareYukiwa = defineCrest({
  id: "hanare-yukiwa",
  name: { en: "Separate snow ring", ja: "離れ雪輪" },
  reading: "はなれゆきわ",
  romaji: "hanare yukiwa",
  frame: "none",
  motifs: [{ motif: "snow-ring", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["はなれゆきワ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 15,
    place: { en: "left page, first row, second column from the right: はなれゆきワ", ja: "左頁、一段目、右から二列目「はなれゆきワ」" },
    read: "2026-12-23",
    measured: true,
  },
  measured: "A broad snow ring has eighteen low bumps on its outer edge and a plain round opening, 61 on a reach of 96. At every third notch the printed outline curls into a small round loop; here each loop is a white drop open to the notch. The bumps differ in size in the print and its opening sits about three units high; here the bumps are eighteen equal arcs and the opening is in the middle.",
  construction: {
    en: "Set eighteen equal circles round the ring so that their arcs make the bumps. Strike the round opening. Cut a small round drop at every third notch, where it opens to the outside.",
    ja: "同じ大きさの円を十八個、輪に沿って並べ、その弧で外側の丸い波を作ります。中央を丸く抜き、波の谷の二つおきに、外へ開いた小さな丸い抜きを入れます。",
  },
  build: hanareYukiwaBuild,
});
