import { SHINSEN_MONCHO } from "./books.ts";
import { shinpoGasaBuild } from "./traced/shinpo-gasa.ts";
import { defineCrest } from "./util.ts";

export const shinpoGasa = defineCrest({
  id: "shinpo-gasa",
  name: { en: "Sacred-treasure hat", ja: "神宝笠" },
  reading: "しんぽうがさ",
  romaji: "shinpo gasa",
  frame: "none",
  motifs: [{ motif: "conical-hat", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["神宝かさ"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 16,
    place: { en: "right page, fourth row, fourth column from the right: 神宝かさ", ja: "右頁、四段目、右から四列目「神宝かさ」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "A wide hat with a tall round crown and a double rim has a cloth hanging under it, a loop of cord on each side of the crown, and two cords that cross below and end in tassels. The cloth carries a vine of small curls with one leaf at the foot, two hanging from the rim and one cut off at each lower corner. The two sides are uneven in the print, the right tassel sits about six units lower, and the curls are placed freely; here the right half is averaged with the left and mirrored, with twelve curls and tendrils on each side. Only the crossing of the cords is not even: the one from the left lies in front.",
  construction: {
    en: "Draw one side of the hat: the crown and brim, the rim, the cloth, the loop and the tassel, and mirror it. Leave the vine and the leaves on the cloth as thin white lines. Then cross the two cords below, and cut the back one with a white line.",
    ja: "笠の片側を描き、左右に返します。丸い頭とつば、ふち、下がる布、紐の輪、房の順です。布の上には蔓と葉を細い白い線で残します。最後に下で二本の紐を交わらせ、後ろの紐を白い線で切ります。",
  },
  build: shinpoGasaBuild,
});
