import { SHINSEN_MONCHO } from "./books.ts";
import { inariBatoBuild } from "./drawn/inari-bato.ts";
import { defineCrest } from "./util.ts";

export const inariBato = defineCrest({
  id: "inari-bato",
  name: { en: "Inari dove", ja: "稲荷鳩" },
  reading: "いなりばと",
  romaji: "inari bato",
  frame: "none",
  motifs: [{ motif: "dove", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["いなりはと"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 8,
    place: { en: "right page, first row, fourth column from the right: いなりはと", ja: "右頁、一段目、右から四列目「いなりはと」" },
    read: "2026-12-22",
    measured: true,
  },
  measured: "The dove is drawn from the centres of the printed lines in a 320-pixel crop of the cell, centred between the bill and the farthest tail feather. The 200-unit page takes 0.625 units per scan pixel, putting the diagonal inside the layout circle. The coordinates in the drawing were read from that crop enlarged about 2.57 times, so they are placed at 0.243 units each. The eye is rounded and the two feet use one outline, shifted down and towards the tail for the nearer foot. The printed feather divisions and overlap lines are 2-unit paper cuts.",
  construction: {
    en: "A left-facing dove with a round head, a ringed eye and a full breast. The folded wing carries two rows of short scallops above longer curled marks. The three tail feathers spread below it. The feet repeat one three-toed outline.",
    ja: "丸い頭に輪の形の目を置き、胸をふくらませた左向きの鳩です。たたんだ翼には短い弧を二段に並べ、その下に長く曲がる筋を入れます。翼の下から三枚の尾羽を広げ、足には、指が三本ある同じ形を二つ使います。",
  },
  note: { en: "The print’s feet differ slightly. Both use one three-toed outline here.", ja: "紋帳では二本の足の形が少しちがいますが、ここでは両方に同じ三本指の形を使いました。" },
  build: inariBatoBuild,
});
