import { SHINSEN_MONCHO } from "./books.ts";
import { matsubaMaruNiKiriZuruBuild } from "./traced/matsuba-maru-ni-kiri-zuru.ts";
import { defineCrest } from "./util.ts";

export const matsubaMaruNiKiriZuru = defineCrest({
  id: "matsuba-maru-ni-kiri-zuru",
  name: { en: "Paulownia crane in a pine-needle ring", ja: "松葉丸に桐鶴" },
  reading: "まつばまるにきりづる",
  romaji: "matsuba maru ni kiri-zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }, { motif: "paulownia", count: 1, arrangement: "single" }, { motif: "pine", count: 1, arrangement: "ring" }],
  families: [],
  aliases: ["松ば丸きりつる"],
  construction: {
    en: "A crane made of paulownia flies inside a ring. Three star-shaped flowers form the back, three leaves with veins form the wing, body and tail, and two budding stalks trail behind as legs. A long bud reaches forward as the head and neck. The ring is a pair of pine needles bent round from one foot.",
    ja: "桐で形を作った鶴が輪の中を飛ぶ紋です。星の形の花三つが背になり、葉脈のある葉三枚が翼と体と尾になります。つぼみの付いた二本の茎は、後ろに伸びる足です。前に伸びる長いつぼみが、頭と首になります。輪は、一つの根元から曲げた二本の松葉です。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.61 units to a pixel of the full-size scan. Calling the head and neck a bud is our reading. The needles are drawn smooth and the outer one follows a true circle. The wing tip and tail tip are kept clear of the ring, which they touch in the print. The foot of the needles is pulled in by a few units. A small dash beside the flowers and some specks are left out. The print shows no eye and none is drawn. The label is read 松ば丸 きりつる; 桐鶴 (paulownia crane) follows the picture.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 39,
    place: { en: "right page, first row, second column from the right: 松ば丸 きりつる", ja: "右頁、一段目、右から二列目「松ば丸 きりつる」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: matsubaMaruNiKiriZuruBuild,
});
