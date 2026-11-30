import { SHINSEN_MONCHO } from "./books.ts";
import { mukaiZuruBuild } from "./drawn/mukai-zuru.ts";
import { tobiZuruBuild } from "./drawn/tobi-zuru.ts";
import { defineCrest } from "./util.ts";
import { chuMukaiZuruBuild } from "./drawn/chu-mukai-zuru.ts";

export const tobiZuru = defineCrest({
  id: "tobi-zuru",
  name: { en: "Flying crane", ja: "飛び鶴" },
  reading: "とびづる",
  romaji: "tobi zuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["飛鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, third row, second column from the right: 飛鶴", ja: "右頁、三段目、右から二列目「飛鶴」" },
    read: "2026-11-28",
    measured: true,
  },
  measured: "The span, wing notches, beak and branching toes were set from the same 1892 cell, using its centre at (164, 174) and 0.56 page units per scan pixel. The two wings are exact mirrors. The pointed tail feathers and the chest are placed from the printed overlap, with the crane's head below and to the left.",
  construction: {
    en: "Spread matching wings around the layered breast. Above it, fan pointed tail feathers and extend two curved legs. Cut the feather divisions in one paper width.",
    ja: "重ねた胸の羽の両側に同じ形の翼を広げます。その上に先のとがった尾羽を開き、曲がった足を二本伸ばします。羽のすき間は同じ幅です。",
  },
  placementBuild: { module: new URL("./drawn/tobi-zuru.ts", import.meta.url), export: "tobiZuruBuild" },
  build: tobiZuruBuild,
});

export const mukaiZuru = defineCrest({
  id: "mukai-zuru",
  name: { en: "Facing cranes", ja: "向かい鶴" },
  reading: "むかいづる",
  romaji: "mukaizuru",
  frame: "none",
  motifs: [{ motif: "crane", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["向ひ鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 22,
    place: { en: "right page, first row, second column from the right, 向ひ鶴", ja: "右頁、一段目、右から二列目「向ひ鶴」" },
    read: "2026-11-29",
    measured: true,
  },
  measured: "The round wing, breast rows and lower crossing follow the labelled 22 R1 C2 cell. The necks keep the same cell's crown and shoulder stations. Their long bills meet at the sprig, and printed feather lines are reserved as paper.",
  construction: {
    en: "Open white feather lines in a round field of ink. Set two long crane bills at the sprig, and cross the tails below.",
    ja: "丸い黒地に羽の白い筋を入れます。長いくちばしで中央の枝をくわえ、下で尾を交差させます。",
  },
  placementBuild: { module: new URL("./drawn/mukai-zuru.ts", import.meta.url), export: "mukaiZuruBuild" },
  build: mukaiZuruBuild,
});

export const chuMukaiZuru = defineCrest({
  id: "chu-mukai-zuru",
  name: { en: "Medium facing cranes", ja: "中向かい鶴" },
  reading: "ちゅうむかいづる",
  romaji: "chū mukaizuru",
  frame: "ring-thin",
  motifs: [{ motif: "crane", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["中向ひ鶴"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 21,
    place: { en: "left page, second row, fourth column from the right, 中向ひ鶴", ja: "左頁、二段目、右から四列目「中向ひ鶴」" },
    read: "2026-11-29",
    measured: true,
  },
  measured: "The ring spans 309 pixels in the labelled 21 L2 C4 cell, with 14 pixels between the printed rim lines. The crown opening, bills, breast arcs and lower tail points are measured in the same cell. Exact reflection places the second crane.",
  construction: {
    en: "Open white feather lines along the shoulders and breasts of two cranes inside a ring. Bring their long bills together, and turn the two tail points toward the middle.",
    ja: "輪の中に鶴を二羽置き、肩と胸の羽に白い筋を入れます。長いくちばしを合わせ、二つの尾の先を内へ向けます。",
  },
  placementBuild: { module: new URL("./drawn/chu-mukai-zuru.ts", import.meta.url), export: "chuMukaiZuruBuild" },
  build: chuMukaiZuruBuild,
});
