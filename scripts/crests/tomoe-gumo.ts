import { SHINSEN_MONCHO } from "./books.ts";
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
