import { SHINSEN_MONCHO } from "./books.ts";
import { hanaUsagiBuild } from "./drawn/hana-usagi.ts";
import { defineCrest } from "./util.ts";

export const hanaUsagi = defineCrest({
  id: "hana-usagi",
  name: { en: "Flower rabbit", ja: "花兎" },
  reading: "はなうさぎ",
  romaji: "hana usagi",
  frame: "none",
  motifs: [{ motif: "rabbit", count: 1, arrangement: "single" }, { motif: "wave", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["花うさぎ"],
  source: { ...SHINSEN_MONCHO, frame: 25, place: { en: "left page, fourth row, first column from the right: 花うさぎ", ja: "左頁、四段目、右から一列目「花うさぎ」" }, read: "2026-12-22", measured: true },
  measured: "An upright arch 129 wide at its foot and 147 tall stands on a level base; its top is an arc of radius 59. Inside, waves run in from both walls towards the open middle, eight on the left and six on the right, each a band along a compass arc that ends in a round head hooking back under itself, with one white line along it. Lower down, two streaks fall to the right wall, one falls from under the rabbit's body, and a wave rolls to the right over a low swell that lies on the base. The rabbit sits low in the arch: a round body with a pointed ear lying back, and in front of it a broad face with two pointed ears, round eyes, cheek lines, a nose and a mouth. The print draws its waves as outlines, with more lines low on both sides than are drawn here, and two short bands under the top of the arch that are left out. The places of the waves and their hooks follow the print; their widths are made regular.",
  construction: {
    en: "Draw the arch as a ring: straight sides, a level base and a compass arc over the top. Run wave bands in from both walls along compass arcs, and end each in a round head with a small round bite behind it, so that it hooks. Rule one white line along each band. Add the plain falling streaks, and lay a low swell on the base. Then draw the rabbit's body, and over it the face with its two ears, mirrored left and right.",
    ja: "まっすぐな両側、平らな底、上のコンパスの弧で、枠を輪に描きます。両側の壁からコンパスの弧に沿って波の帯を入れ、先を丸くし、そのうしろを小さな円でえぐって巻いた波頭にします。帯ごとに白い筋を一本入れます。流れ落ちる筋を足し、底に低いうねりを置きます。兎の胴を描き、その上に、左右同じ形の耳のある顔を重ねます。",
  },
  build: hanaUsagiBuild,
});
