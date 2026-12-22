import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuKasaneKakeGumoBuild } from "./traced/mitsu-kasane-kake-gumo.ts";
import { defineCrest } from "./util.ts";

export const mitsuKasaneKakeGumo = defineCrest({
  id: "mitsu-kasane-kake-gumo",
  name: { en: "Three overlapping clouds", ja: "三つ重ね掛け雲" },
  reading: "みつかさねかけぐも",
  romaji: "mitsu kasane kake gumo",
  frame: "none",
  motifs: [{ motif: "cloud", count: 3, arrangement: "radial" }],
  families: [],
  aliases: ["三ッかさねかけ雲"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 27,
    place: {
      en: "left page, first row, first column from the right: 三ッかさねかけ雲",
      ja: "左頁、一段目、右から一列目「三ッかさねかけ雲」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Three cloud banks overlap around a small open centre. Each has one curled end and two following streaks.",
    ja: "雲三つを、小さな白い中心のまわりに重ねます。それぞれに巻き一つと、それに沿うすじ二本を入れます。",
  },
  note: {
    en: "Each cloud laps over the next one round the circle in 三ッかさねかけ雲. The cell's three clouds are the same shape with small differences, so the outline, the curl and the two streaks are the mean of the three, turned by exact thirds. The leading edge of each cloud runs on into its curl as one line, as printed. The printed lines are white lines 2.4 units wide on their centres. The small three-sided space in the middle is left open. The streaks stop short of the neighbouring cloud, where two of the six touch it in the print.",
    ja: "「三ッかさねかけ雲」の図では、三つの雲が順にとなりの雲の上に重なります。三つは同じ形で少しずつちがうだけなので、輪郭、巻き、二本のすじは三つの平均を取り、正確に三分の一回転ずつ置きました。雲の前の縁は、図のとおり一本の線のまま巻きにつながります。図の線の中心に幅2.4単位の白い線を入れました。真ん中の小さな三角のすき間は白く残しました。すじは、図では六本のうち二本がとなりの雲に触れていますが、どれも手前で止めました。",
  },
  build: mitsuKasaneKakeGumoBuild,
});
