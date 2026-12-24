import { MEIJI_MONCHO } from "./books.ts";
import { goheidateKabutoBuild } from "./drawn/goheidate-kabuto.ts";
import { defineCrest } from "./util.ts";

export const goheidateKabuto = defineCrest({
  id: "goheidate-kabuto",
  name: { en: "Helmet with a gohei crest", ja: "御幣立兜" },
  reading: "ごへいだてかぶと",
  romaji: "goheidate kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }, { motif: "hei", count: 1, arrangement: "upright" }],
  families: [],
  aliases: ["ごへい立かぶと"],
  source: {
    ...MEIJI_MONCHO,
    frame: 23,
    place: { en: "left page, first row, first column from the right: ごへい立かぶと", ja: "左頁、一段目、右から一列目「ごへい立かぶと」" },
    read: "2026-12-24",
    measured: true,
  },
  measured: "Read with half the width of the print at 92 units. The helmet is turned to one side, so its two halves differ and nothing is mirrored. The print is drawn in outline; here the parts are solid and their lines white, so a double outline is a solid border inside which one white line runs. The bowl has eight white lines, as in the print. Its studs are blurred there and cannot be counted, so they are small white dots at equal steps down each panel. The round knob at the top is a true circle, and the rod is solid, where the print leaves a narrow white line inside it. The three rows of lacing have eight, eleven and eleven lines on the left and three, five and seven on the right, as counted in the print, made straight, of one width and at equal steps. The small scraps of paper beside the brow plate and the right flap are closed.",
  construction: {
    en: "A helmet is turned a little to one side. Eight white lines spread down its bowl from a round knob, with small studs in rows between them. A plate with one stud lies over the brow, and from it a rod stands up in front of the bowl and carries the pointed paper of a gohei, the white paper offering of a shrine. The neck guard hangs down on both sides in three rows of laced plates, marked with short white lines, and ends in a solid foot with curved white lines. A flap with one stud is turned back over the left side, and the right flap, seen from its edge, is a curling band.",
    ja: "少し横を向いた兜の紋です。鉢には丸いつまみから下へ白い線を八本広げ、その間に小さな鋲を並べます。額には鋲が一つある板を当て、そこから鉢の前に棒を立てて、先のとがった御幣の紙を付けます。左右に下がるしころ（首を守る部分）は、短い白い線でおどし糸を表した三段の板と、曲がった白い線のある裾からなります。左には鋲が一つある吹き返しを重ね、右の吹き返しは横から見た形で、巻いた帯のように描きます。",
  },
  placementBuild: { module: new URL("./drawn/goheidate-kabuto.ts", import.meta.url), export: "goheidateKabutoBuild" },
  build: goheidateKabutoBuild,
});
