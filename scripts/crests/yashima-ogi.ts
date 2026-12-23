import { SHINSEN_MONCHO } from "./books.ts";
import { yashimaOgiBuild } from "./traced/yashima-ogi.ts";
import { defineCrest } from "./util.ts";

export const yashimaOgi = defineCrest({
  id: "yashima-ogi",
  name: { en: "Yashima fan", ja: "八島扇" },
  reading: "やしまおうぎ",
  romaji: "yashima ogi",
  frame: "none",
  motifs: [{ motif: "fan", count: 1, arrangement: "single" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["八しまあふぎ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 36,
    place: { en: "right page, fourth row, second column from the right: 八しまあふぎ", ja: "右頁、四段目、右から二列目「八しまあふぎ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "The crest is about 296 pixels wide in the cell. The waves, the fan and the six drops are drawn where they are printed, with the wiggles smoothed. The drops, printed as small rings, are filled, and one keeps its pointed top. The blotted ribs of the fan are drawn as five thin even lines, and the slat beside the fan at the right is drawn plain. The printed lines become white cuts 2 units wide.",
  construction: {
    en: "An open fan with a sun on it floats at the top of a circle of curling waves. Six drops of spray fly in the open space below its pivot. The name recalls the fan shot down at the battle of Yashima.",
    ja: "日の丸のある開いた扇が、巻いた波の輪の上に浮かびます。扇の要の下の空いたところに、しぶきが六つ飛びます。名前は、屋島の戦いで射落とされた扇にちなみます。",
  },
  build: yashimaOgiBuild,
});
