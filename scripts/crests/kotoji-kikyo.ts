import { SHINSEN_MONCHO } from "./books.ts";
import { kotojiKikyoBuild } from "./drawn/kotoji-kikyo.ts";
import { defineCrest } from "./util.ts";

export const kotojiKikyo = defineCrest({
  id: "kotoji-kikyo",
  name: { en: "Koto-bridge bellflower", ja: "琴柱桔梗" },
  reading: "ことじききょう",
  romaji: "kotoji kikyō",
  frame: "none",
  motifs: [{ motif: "bellflower", count: 5, arrangement: "radial" }],
  families: [],
  aliases: ["ことぢききやう"],
  construction: {
    en: "Five petals, each two equal compass arcs meeting in a blunt tip, are turned a fifth of a turn apart. A narrow slit with a round bottom runs in between neighbours. A white circle marks the centre, and every petal has a long and a short almond drawn in white line on its axis.",
    ja: "同じ大きさの二つの弧が鈍い先で出会う花びらを、五分の一回転ずつずらして五枚並べます。となり合う花びらの間に、底の丸い細い切れ込みを入れます。中心は白い輪で表し、どの花びらにも、軸に沿って長いアーモンド形と短いアーモンド形を白い線で描きます。",
  },
  measured: "Frame 33, in the cell's own pixels from the middle of its ring. The five printed tips stand 148 to 158 from the middle on axes about 72 degrees apart; here they are 153 on exact fifths of a turn. Each printed rim falls to about 128 at 26 degrees off the axis, and is drawn as an arc of radius 192. The slits lie halfway between the axes and end in a round bottom about 9 across. The printed slits end 62 to 75 from the middle in three places and shallower, in a curled hook, in two; all five are drawn 69 deep. The long almond runs from 68 to 148 on the axis and is 23.5 across its outer lines, the short one from 18 to 62 and 18 across. The ring's printed line is centred 18.4 out. The printed lines are about 5 wide and are drawn as white lines of that width.",
  source: { ...SHINSEN_MONCHO, frame: 33, place: { en: "left page, first row, first column from the right: ことぢききやう", ja: "左頁、一段目、右から一列目「ことぢききやう」" }, read: "2026-11-29", measured: true },
  build: kotojiKikyoBuild,
});
