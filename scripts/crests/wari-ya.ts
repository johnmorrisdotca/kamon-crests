import { SHINSEN_MONCHO } from "./books.ts";
import { wariYaBuild } from "./traced/wari-ya.ts";
import { defineCrest } from "./util.ts";

export const wariYa = defineCrest({
  id: "wari-ya",
  name: { en: "Split arrows", ja: "割り矢" },
  reading: "わりや",
  romaji: "wari ya",
  frame: "none",
  motifs: [{ motif: "arrow", count: 2, arrangement: "crossed" }],
  families: [],
  aliases: ["わり矢"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 29,
    place: { en: "left page, second row, third column from the right: わり矢", ja: "左頁、二段目、右から三列目「わり矢」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "Two arrows split lengthwise, each a bent shaft with its feather on one side only, cross high up, the one rising to the right in front. Each feather has three groups of three white lines; where the back feather comes out below the crossing, only the last of its middle group shows here, two in the print. The two differ a little in the print; here one, averaged from both, is mirrored.",
  construction: {
    en: "Draw one bent shaft with a feather along its upper side, a white line between them, and cut three groups of three white lines across the feather. Mirror it for the second arrow, and cut the second back by a white line where it passes behind the first.",
    ja: "曲がった矢の軸と、その上側だけに付く羽根を描き、間に白い線を残します。羽根には三本ずつの白い線を三か所に入れます。左右を返してもう一本を作り、後ろになる矢は前の矢に沿って白い線の幅だけ切ります。",
  },
  build: wariYaBuild,
});
