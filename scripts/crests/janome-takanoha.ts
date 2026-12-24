import { MEIJI_MONCHO } from "./books.ts";
import { janomeTakanohaBuild } from "./drawn/janome-takanoha.ts";
import { defineCrest } from "./util.ts";

export const janomeTakanoha = defineCrest({
  id: "janome-takanoha",
  name: { en: "Hawk feathers in a bull's-eye ring", ja: "蛇の目鷹の羽" },
  reading: "じゃのめたかのは",
  romaji: "janome taka no ha",
  frame: "none",
  motifs: [{ motif: "hawk-feather", count: 3, arrangement: "radial" }],
  families: [],
  source: { ...MEIJI_MONCHO, frame: 25, place: { en: "left page, first row, third column from the right: 蛇の目たか", ja: "左頁、一段目、右から三列目「蛇の目たか」" }, read: "2026-12-24", measured: true },
  measured: "Read with the outer circle at 96 units. The feather is the mean of the three printed ones, whose tips stand up to 14 degrees off exact thirds and whose bars differ by up to 12 degrees; the three are equal here. The shaft is one white line, as printed, not the two of the package's straight feathers. The thin ring outside is the space between the two outermost printed circles.",
  construction: {
    en: "Three hawk feathers bend round to make one thick ring with a plain round hole, each tip running clockwise into the next feather. A white shaft line circles the middle of the ring, and two bars of three slanting white lines cross each feather. A thin ring runs round the outside.",
    ja: "鷹の羽を三枚曲げてつなぎ、真ん中に丸い穴のあいた太い輪にします。羽の先は、時計回りにとなりの羽へ続きます。輪の中ほどを、羽の軸を表す白い線が一周します。どの羽にも、三本一組の斜めの白い線を二か所に入れます。外側を細い輪で囲みます。",
  },
  build: janomeTakanohaBuild,
});
