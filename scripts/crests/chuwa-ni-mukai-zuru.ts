import { SHINSEN_MONCHO } from "./books.ts";
import { build } from "./traced/chuwa-ni-mukai-zuru.ts";
import { defineCrest } from "./util.ts";

export const chuwaNiMukaiZuru = defineCrest({
  id: "chuwa-ni-mukai-zuru",
  name: { en: "Facing cranes in a medium ring", ja: "中輪に向かい鶴" },
  reading: "ちゅうわにむかいづる",
  romaji: "chūwa ni mukai zuru",
  frame: "ring-medium",
  motifs: [{ motif: "crane", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["中わニ向ひつる"],
  construction: {
    en: "Two cranes stand face to face inside a medium ring. Their bills hang down side by side, rows of small scales mark their breasts, and their raised wings follow the ring.",
    ja: "中輪の中で、二羽の鶴が向かい合います。くちばしを並べて下げ、胸に小さなうろこ模様があり、上げた翼が輪に沿います。",
  },
  measured: "Vectorised from frame 21, left page, row 2, column 4. The left printed bird is drawn, set upright and mirrored exactly, where the two printed birds differ in their feathers. The ring keeps the width of the printed one. White lines about 2 units wide stand for the printed lines.",
  source: { ...SHINSEN_MONCHO, frame: 21, place: { en: "left page, second row, fourth column from the right: 中わニ向ひつる", ja: "左頁、二段目、右から四列目「中わニ向ひつる」" }, read: "2026-12-23", vectorised: true },
  build,
});
