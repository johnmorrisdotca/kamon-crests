import { MEIJI_MONCHO } from "./books.ts";
import { mitsuKakitsubataBuild } from "./drawn/mitsu-kakitsubata.ts";
import { defineCrest } from "./util.ts";

export const mitsuKakitsubata = defineCrest({
  id: "mitsu-kakitsubata",
  name: { en: "Three irises", ja: "三つ杜若" },
  reading: "みつかきつばた",
  romaji: "mitsu kakitsubata",
  frame: "none",
  motifs: [{ motif: "rock-iris", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ツかきつばた"],
  source: { ...MEIJI_MONCHO, frame: 20, place: { en: "right page, second row, third column from the right: 三ツかきつばた", ja: "右頁、二段目、右から三列目「三ツかきつばた」" }, read: "2026-12-26", measured: true },
  measured: "Frame 20, at about 1.7 pixels per unit. The three flowers range from about 125 to 145 units across. They are drawn equally wide at 120 degrees, with the heart and two side petals from the top flower and seven inward fingers. The two sides of each flower match apart from the crease of the heart and the small leaf along its upper-left shoulder. That leaf shares an edge with the heart in the print. A white seam 1.8 wide separates the two here, as at the side leaves. The print has uneven fingers and partly missing outlines at lower right.",
  construction: {
    en: "Three irises point outwards around an open centre. Each has a heart-shaped petal between two broad side petals, a small leaf on the heart's upper-left shoulder and one at each side tip and a row of seven narrow petals towards the middle. A white fold marks each of the three broad petals.",
    ja: "三輪の杜若が、中央を空けて外向きに並びます。どの花もハート形の花びらの左右に広い花びらを一枚ずつ置き、ハート形の花びらの左上と左右の花びらの先に小さな葉を一枚ずつ付けます。中央側には細い花びらを七枚並べ、広い花びらには白い折れ目を一本ずつ入れます。",
  },
  build: mitsuKakitsubataBuild,
});
