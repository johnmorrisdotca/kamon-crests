import { C0, Path, R, circle, polar } from "../construct/geo.ts";
import { cell } from "./kaku-meyui.ts";
import { defineCrest } from "./util.ts";

export const fujiWa = defineCrest({
  id: "fuji-wa",
  name: { en: "Wisteria ring", ja: "藤輪" },
  reading: "ふじわ",
  romaji: "fuji wa",
  frame: "none",
  motifs: [{ motif: "wisteria", count: 1, arrangement: "ring" }],
  families: [],
  aliases: ["ふじ輪"],
  source: cell(15, "left page, row 4, second column from the right: ふじ輪", "左頁、四段目、右から二列目「ふじ輪」"),
  measured: "Sixteen slanted divisions appear on each side of a narrow concentric strip. The rounded ridges make the outside and inside edges scalloped, with the opening about two thirds of the diameter.",
  construction: {
    en: "Strike the narrow central strip. Set sixteen slanted, rounded wisteria leaves on each side, with white breaks between them. The outer caps face out and the inner caps face the opening.",
    ja: "中央に細い輪を打ち、その両側に丸みを帯びた斜めの藤の葉を十六ずつ配します。葉の間を細く白く残し、外の葉は外へ、内の葉は中央の空きへ向けます。",
  },
  build(c) {
    c.guideCircle(C0, R);
    c.fill("plain-ring", circle(C0, 79.9).join(circle(C0, 76.6)), "evenodd");
    const outerFoot = 81.2;
    const innerFoot = 75.3;
    for (let angle = 12; angle < 372; angle += 22.5) {
      const a = angle + 0.9;
      const b = angle + 21.6;
      const outer = new Path()
        .M(polar(outerFoot, a + 2))
        .L(polar(93.2, a - 4))
        .A(31, 0, 1, polar(93.2, b - 4))
        .L(polar(outerFoot, b + 2))
        .A(outerFoot, 0, 0, polar(outerFoot, a + 2))
        .Z();
      const inner = new Path()
        .M(polar(innerFoot, a + 2))
        .A(innerFoot, 0, 1, polar(innerFoot, b + 2))
        .L(polar(66, b - 4))
        .A(27, 0, 1, polar(66, a - 4))
        .Z();
      c.group(() => {
        c.fill("plain-ring", outer);
        c.fill("plain-ring", inner);
      });
    }
  },
});
