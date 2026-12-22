import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/oni-kabuto.ts";
import { defineCrest } from "./util.ts";

export const oniKabuto = defineCrest({
  id: "oni-kabuto",
  name: { en: "Demon helmet", ja: "鬼兜" },
  reading: "おにかぶと",
  romaji: "oni kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["鬼かぶと"],
  construction: {
    en: "The frame 10 cell gives the asymmetric pointed bowl, double brow band, scalloped cheek plates and knotted cord. The contours are smoothed at their joins and the printed seams are reserved as paper.",
    ja: "10コマの図から、左右非対称のとがった鉢、二重の鉢巻、波形の頬当て、結び紐を描きます。曲線のつなぎ目を整え、図の筋を白く抜きます。",
  },
  source: {
    ...SHINSEN_MONCHO,
    frame: 10,
    place: { en: "left page, fourth row, fourth column from the right: 鬼かぶと", ja: "左頁、四段目、右から四列目「鬼かぶと」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build,
});
