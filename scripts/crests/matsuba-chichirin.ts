import { SHINSEN_MONCHO } from "./books.ts";
import { matsubaChichirinBuild } from "./traced/matsuba-chichirin.ts";
import { defineCrest } from "./util.ts";

export const matsubaChichirin = defineCrest({
  id: "matsuba-chichirin",
  name: { en: "Pine needles and pine cone", ja: "松葉ちちりん" },
  reading: "まつばちちりん",
  romaji: "matsuba chichirin",
  frame: "none",
  motifs: [{ motif: "pine", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["まつ葉ちゝりん"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 31,
    place: { en: "right page, third row, first column from the right: まつ葉ちゝりん", ja: "右頁、三段目、右から一列目「まつ葉ちゝりん」" },
    read: "2026-12-23",
    vectorised: true,
  },
  measured: "One large pine cone stands upright on a short branch, with five needles on the left behind it and four on the right. The printed scales are uneven; here they stand in regular rows that overlap upwards, the same on both sides. The needles and the branch keep their printed places. The branch is cut by the frame of the cell in the print and ends here in a slanting cut.",
  construction: {
    en: "Stack rows of pointed scales, each row half a step from the one below and behind it, into an egg-shaped cone, with a white line round every scale. Mirror its left side for the right. Set the bent branch below and the slim needles behind on both sides.",
    ja: "先の尖ったうろこを段に並べ、上の段を下の段の後ろに半分ずつずらして重ね、卵形の松かさを作ります。うろこの間は白い線で分け、左側を返して右側にします。下に曲がった枝を、後ろの左右に細い松葉を置きます。",
  },
  build: matsubaChichirinBuild,
});
