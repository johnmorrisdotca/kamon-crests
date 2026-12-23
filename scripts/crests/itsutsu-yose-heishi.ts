import { SHINSEN_MONCHO } from "./books.ts";
import { itsutsuYoseHeishiBuild } from "./traced/itsutsu-yose-heishi.ts";
import { defineCrest } from "./util.ts";

export const itsutsuYoseHeishi = defineCrest({
  id: "itsutsu-yose-heishi",
  name: { en: "Five gathered sake flasks", ja: "五つ寄せ瓶子" },
  reading: "いつつよせへいし",
  romaji: "itsutsu yose heishi",
  frame: "none",
  motifs: [{ motif: "sake-flask", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["五ッよせへいし", "五つ寄せへいし"],
  construction: {
    en: "Five sake flasks stand foot to foot round an open five-sided middle. Each has a silk cover with scalloped edges and a round curl on each side, a neck tied with two bands, three folds down its body and a loop of cord at each shoulder.",
    ja: "五つの瓶子が、底を中央へ向けて並び、中に五角形のすき間を作ります。瓶子にはそれぞれ、縁が波形で両脇に丸い巻きのある絹の覆いと、首を結ぶ二本の帯と、胴の三本のひだと、両肩の紐の輪があります。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.65 units to a pixel of the full-size scan, and drawn as smooth curves. One half of a flask, the mean of the printed ones, is mirrored and turned by exact fifths. The five printed flasks differ by up to about 8 units at the tips of their covers. The hooked curls are drawn as round openings of one size, and the double lines of a cord as one solid cord. The white lines are 2 wide.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 10,
    place: { en: "left page, fourth row, third column from the right: 五ッよせへいし", ja: "左頁、四段目、右から三列目「五ッよせへいし」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: itsutsuYoseHeishiBuild,
});
