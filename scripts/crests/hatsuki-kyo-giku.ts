import { SHINSEN_MONCHO } from "./books.ts";
import { hatsukiKyoGikuBuild } from "./traced/hatsuki-kyo-giku.ts";
import { defineCrest } from "./util.ts";

export const hatsukiKyoGiku = defineCrest({
  id: "hatsuki-kyo-giku",
  name: { en: "Kyoto chrysanthemum with leaves", ja: "葉付き京菊" },
  reading: "はつききょうぎく",
  romaji: "hatsuki kyōgiku",
  frame: "none",
  motifs: [{ motif: "chrysanthemum", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["きやう菊"],
  construction: {
    en: "A chrysanthemum of fourteen petals, seen from above at a slant, lies across the foot. Behind it two lobed leaves stand up and meet at the top. White midribs run into every lobe, with side veins on both sides.",
    ja: "斜め上から見た十四枚の花びらの菊を、下に横たえるように置きます。その後ろから、切れ込みのある葉が二枚立ち上がり、上で向かい合います。葉のどの部分にも白い主脈が通り、両側に細い葉脈が付きます。",
  },
  note: {
    en: "The book gives two crests the same name; 葉付き (with leaves) is added here to tell this one apart.",
    ja: "紋帳には同じ名前の紋が二つあるので、こちらには「葉付き」を付けました。",
  },
  measured: "Vectorised from the middle of the printed lines, 0.58 units to a pixel of the full-size scan. The printed flower stands about 4 units right of the leaves' middle and is moved to share one middle line, so its petals stand up to about 9 units from the print. The inner points of the two leaves are set 2 to 3 units further apart than printed so that they do not touch. The lowest vein of each leaf is raised about 1.5 units, clear of the flower. The white lines are 2 wide and the veins 1.7. The book prints きやう菊 here and きやうきく on the right page of the same frame (kyo-giku); 葉付き (with leaves) is our addition to tell the two apart. The leaves are drawn from the printed right side and the flower is the mean of its two sides, and each is mirrored. Three low short veins on the outer lobes are left out, one on the printed right side and two on the left.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 39,
    place: { en: "left page, third row, third column from the right: きやう菊", ja: "左頁、三段目、右から三列目「きやう菊」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: hatsukiKyoGikuBuild,
});
