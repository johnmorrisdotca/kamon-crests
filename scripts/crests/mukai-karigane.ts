import { SHINSEN_MONCHO } from "./books.ts";
import { mukaiKariganeBuild } from "./traced/mukai-karigane.ts";
import { defineCrest } from "./util.ts";

export const mukaiKarigane = defineCrest({
  id: "mukai-karigane",
  name: { en: "Facing wild geese", ja: "向かい雁金" },
  reading: "むかいかりがね",
  romaji: "mukai karigane",
  frame: "none",
  motifs: [{ motif: "goose", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["むかひかりがね"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 18,
    place: { en: "right page, fourth row, first column from the right: むかひかりがね", ja: "右頁、四段目、右から一列目「むかひかりがね」" },
    read: "2026-12-22",
    vectorised: true,
  },
  measured: "The pair spans about 325 pixels in the cell. The two knotted bodies are one shape, averaged from both birds and given a half turn, which moves the wing tips by up to about 7 units. The heads are not turned but mirrored, so both eyes stay on the left as printed. The blotted eyes are drawn as even rings. The two beaks meet in one small lozenge, as printed.",
  construction: {
    en: "Two wild geese, each with one wing knotted into a loop, face each other across the middle, one of them upside down. Their beaks touch.",
    ja: "片方の翼を輪に結んだ雁金を二羽、上下に向かい合わせます。上の一羽は逆さで、くちばしの先が触れ合います。",
  },
  build: mukaiKariganeBuild,
});
