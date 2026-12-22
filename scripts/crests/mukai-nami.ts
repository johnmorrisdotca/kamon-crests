import { SHINSEN_MONCHO } from "./books.ts";
import { mukaiNamiBuild } from "./traced/mukai-nami.ts";
import { defineCrest } from "./util.ts";

export const mukaiNami = defineCrest({
  id: "mukai-nami",
  name: { en: "Facing waves", ja: "向かい波" },
  reading: "むかいなみ",
  romaji: "mukai nami",
  frame: "none",
  motifs: [{ motif: "wave", count: 8, arrangement: "stacked" }],
  families: [],
  aliases: ["むかひ浪"],
  source: {
    ...SHINSEN_MONCHO,
    frame: 23,
    place: {
      en: "right page, third row, fourth column from the right: むかひ浪",
      ja: "右頁、三段目、右から四列目「むかひ浪」",
    },
    read: "2026-12-22",
    vectorised: true,
  },
  construction: {
    en: "Pairs of inward-curling waves face each other in four tiers. The lowest pair joins in a broad swell with white waterlines inside it.",
    ja: "内向きに巻く波を左右から向かい合わせ、四段に重ねます。いちばん下の二つは広いうねりでつながり、その中に白い波の線を引きます。",
  },
  note: {
    en: "The four tiers, the round curl of each wave, the foam under it and the foot are read from the cell むかひ浪. The left side is the clearer one and sets the right side to match; in the print the right-hand curls hang a little lower. The middle of the foot is at about the mean of the print's two halves, placed by hand: the white waterlines and the lower edge cross the upright axis in one smooth rise, where the print's run down a little to the right. The heads of the curls are parts of true circles. The widest tier is about 189 units wide on the 200-unit field, and the printed lines are white lines 2.4 units wide on their centres. The space between the curls is open ground. The loose print dots are left out.",
    ja: "「むかひ浪」の図から、四段の波、丸く巻いた波頭、その下の泡の帯、足元を取りました。形のはっきりしている左側を基準にして、右側をそろえました。図では右の波頭が少し下がっています。足元の中央は、図の左右のほぼ平均の位置に、手で置きました。白い波の線と下の縁は、図では右へ少し下がりますが、ここでは中央でなめらかに一度高くなります。波頭の先は円の一部です。いちばん広い段の幅は、200単位の画面で約189単位です。図の線の中心に幅2.4単位の白い線を入れました。波頭の間は白地のままです。離れた点は除きました。",
  },
  build: mukaiNamiBuild,
});
