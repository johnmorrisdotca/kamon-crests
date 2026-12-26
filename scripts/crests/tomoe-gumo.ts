import { MEIJI_MONCHO, SHINSEN_MONCHO } from "./books.ts";
import { futatsuOikakeGumoBuild } from "./drawn/futatsu-oikake-gumo.ts";
import { tomoeGumoBuild } from "./traced/tomoe-gumo.ts";
import { defineCrest } from "./util.ts";

export const tomoeGumo = defineCrest({
  id: "tomoe-gumo",
  name: { en: "Comma-shaped cloud", ja: "巴雲" },
  reading: "ともえぐも",
  romaji: "tomoe gumo",
  frame: "none",
  motifs: [{ motif: "cloud", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ともゑくも"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 27,
    place: {
      en: "right page, fourth row, fourth column from the right: ともゑくも",
      ja: "右頁、四段目、右から四列目「ともゑくも」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "One broad cloud with a scalloped edge winds inward to a single curl, and narrow streaks follow the turn.",
    ja: "縁が波打つ大きな雲が、内側へ巻き込んで一つの渦になります。その巻きに沿って細いすじが流れます。",
  },
  note: {
    en: "Every line comes from ともゑくも. The cloud is one turning shape, not a repeat, so it keeps the cell's uneven shoulders and streaks; only the wobble of the cut lines is smoothed. The long line that parts the foot of the cloud from the outer bank runs on, unbroken, to the tip of the curl. The printed lines are white lines 2.4 units wide on their centres. The outline is open in the print at the right, where the upper bank ends, and at the lower left, where the outer bank meets the foot; both are closed along the curve. Loose specks and a few short burrs on the lines are left out.",
    ja: "線はすべて「ともゑくも」の図から取りました。くり返しではなく一つの巻いた形なので、不ぞろいなふくらみとすじは図のまま残し、彫りの細かなふるえだけをなめらかにしました。雲の足元と外側を分ける長い線は、途切れずに渦の先まで続きます。図の線の中心に幅2.4単位の白い線を入れました。輪郭は、図では上の雲が終わる右側と、外側の雲が足元に出会う左下で開いています。どちらも曲線の流れに沿って閉じました。離れた点と、線から出た短いひげは除きました。",
  },
  build: tomoeGumoBuild,
});

export const futatsuOikakeGumo = defineCrest({
  id: "futatsu-oikake-gumo",
  name: { en: "Two chasing clouds", ja: "二つ追い掛け雲" },
  reading: "ふたつおいかけぐも",
  romaji: "futatsu oikake gumo",
  frame: "none",
  motifs: [{ motif: "cloud", count: 2, arrangement: "radial" }],
  families: [],
  aliases: ["くも"],
  source: { ...MEIJI_MONCHO, frame: 32, place: { en: "right page, second row, second column from the right: くも", ja: "右頁、二段目、右から二列目「くも」" }, read: "2026-12-26", measured: true },
  measured: "The ring of cloud measures about 320 pixels across. The larger head is above and right of the middle, the smaller one below and left. The heads and their streaks differ and keep their own outlines. The unmarked middle is left white between the two banks. The lines are read as white streaks about 2 units wide. Short breaks in the longer lines are closed and the loose dots near the upper head are left out.",
  construction: {
    en: "Two clouds chase each other round a white opening. The larger head curls in at the upper right and the smaller one at the lower left. Long white streaks follow the uneven outer edge and shorter ones curl round the two heads.",
    ja: "二つの雲が白い空きのまわりを追いかけ合います。右上には大きな雲の頭、左下には小さな雲の頭があり、どちらも内側へ巻きます。波打つ外縁に沿って長い白い筋を入れ、二つの頭のまわりには短い筋を巻きます。",
  },
  build: futatsuOikakeGumoBuild,
});
