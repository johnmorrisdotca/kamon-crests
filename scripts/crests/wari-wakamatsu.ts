import { SHINSEN_MONCHO } from "./books.ts";
import { wariWakamatsuBuild } from "./traced/wari-wakamatsu.ts";
import { defineCrest } from "./util.ts";

export const wariWakamatsu = defineCrest({
  id: "wari-wakamatsu",
  name: { en: "Split young pine", ja: "割り若松" },
  reading: "わりわかまつ",
  romaji: "wari wakamatsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["わりわか松"],
  construction: {
    en: "Two thick pine boughs start together at the foot and bow up round the rim to meet at the top, where a small notch parts their ends. Needles stand along the inside of each. On each side two smaller boughs branch off it and lean in and up, one above the other, each with needles on both sides and three buds at its tip; one more bud hangs under each end at the top. The needles are even and all but touch the next bank, and where two banks meet the one behind stops a white line short. The right half is the mirror of the left.",
    ja: "太い松の枝二本が下から左右に分かれ、縁に沿って上へ曲がり、上で向き合います。枝先の間には小さな切れこみがあります。枝の内側には松葉が並びます。左右それぞれ、太い枝から細い枝が上下に二本ずつ分かれ、内側へ斜めに伸びます。細い枝には両側に松葉が付き、先に芽が三つあります。上で向き合う枝先の下にも、芽が一つずつ下がります。松葉は太さと間をそろえ、二つの列が出会う所では、後ろの列を白い線一本分手前で止めます。右半分は左半分の鏡写しです。",
  },
  measured: "Drawn from the cell's left half, 1.66 pixels of the full-size scan to the unit, and mirrored; the printed right half stands a little higher and has a few more needles. The rim is the space between the two printed circles, 10.7 wide, read as two boughs because its ends turn in to a notch at the top. The stems are solid where the print outlines them. Each needle is one stroke 2.4 wide. They follow the slopes of the print's banks and are spaced evenly, so single needles do not sit on the printed ones. In the print the banks run into each other and clot; here the nearer one lies in front. The print's scattered specks are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 30,
    place: { en: "left page, third row, third column from the right: わりわか松", ja: "左頁、三段目、右から三列目「わりわか松」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: wariWakamatsuBuild,
});
