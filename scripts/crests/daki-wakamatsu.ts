import { SHINSEN_MONCHO } from "./books.ts";
import { dakiWakamatsuBuild } from "./traced/daki-wakamatsu.ts";
import { defineCrest } from "./util.ts";

export const dakiWakamatsu = defineCrest({
  id: "daki-wakamatsu",
  name: { en: "Embracing young pines", ja: "抱き若松" },
  reading: "だきわかまつ",
  romaji: "daki wakamatsu",
  frame: "none",
  motifs: [{ motif: "pine", count: 2, arrangement: "facing" }],
  families: [],
  aliases: ["だき若まつ"],
  construction: {
    en: "Two young pine boughs cross at the foot, the right-hand one on top, bow apart and turn in again to meet at the top, filling a circle with a thin rim that is open between their two cut ends. Each bough carries two branches on its outer side and two on its inner side. Every tip has three buds, and rows of even needles stand on both sides of every stem. The needles at the top and the foot run to the rim; those at the sides stop short of it. A narrow open space is left down the middle. Apart from the crossing, the left half is the mirror of the right.",
    ja: "若い松の枝二本が下で交わり、右の枝が上を通ります。二本は左右に開いて弓なりに上がり、上でまた寄り合って、細い縁の円を満たします。縁は、下の二つの切り口の間だけ切れています。どちらの枝にも、外側に二本、内側に二本の小枝が付きます。枝先にはどれも芽が三つあり、どの枝にも両側に同じ太さの松葉が並びます。上と下の松葉は縁に届き、横の松葉は縁の手前で止まります。中央には細長いあきを残します。交わる所のほかは、左半分は右半分の鏡写しです。",
  },
  measured: "Drawn from the cell's right half, the clearer one, 1.64 pixels of the full-size scan to the unit, and mirrored; the printed left half has its branches up to about 8 units lower. The stems are solid where the print outlines them. Each needle is one stroke 2.3 wide, spaced evenly along its stem, so there are a few fewer than in the print, where they clot. The buds are blotted in the print and are read as three to a tip. The rim is the printed circle, 2.4 wide. Specks are left out.",
  source: {
    ...SHINSEN_MONCHO,
    frame: 30,
    place: { en: "left page, first row, fourth column from the right: だき若まつ", ja: "左頁、一段目、右から四列目「だき若まつ」" },
    read: "2026-12-22",
    vectorised: true,
  },
  build: dakiWakamatsuBuild,
});
