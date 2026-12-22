import { SHINSEN_MONCHO } from "./books.ts";
import { mitsuwariMokkoFrame28Build } from "./drawn/mitsuwari-mokko-frame-28.ts";
import { defineCrest } from "./util.ts";

export const mitsuwariMokkoFrame28 = defineCrest({
  id: "mitsuwari-mokko-frame-28",
  name: { en: "Three split quince blossoms (frame 28)", ja: "三つ割り木瓜" },
  reading: "みつわりもっこう",
  romaji: "mitsuwari mokkō",
  frame: "none",
  motifs: [{ motif: "quince-lobes", count: 3, arrangement: "quartered" }, { motif: "karahana", count: 3, arrangement: "quartered" }],
  families: [],
  aliases: ["三ッワリうり"],
  construction: {
    en: "Three half-quinces meet inside a circle. The circle cuts each flower at its heart. One broad lobe points inward, and two side lobes reach along the rim.",
    ja: "半分にした木瓜を三つ、円の内側に合わせます。円は花の中心を通ります。幅広い裂片を一つ内側へ向け、左右の二つを円周に沿わせます。",
  },
  note: {
    en: "Read from frame 28 about (2334, 422) with the outer circle as 100. The inward lobes reach about 84 from their hearts and span about 84 across. The three halves are set at exact thirds. The curled bands and petals follow the published quince construction from frame 44, and the lobes are sized to the frame 28 cell.",
    ja: "28コマの中心座標 (2334, 422) 付近の図で外円を100として測りました。内向きの裂片は花の中心から約84まで届き、幅は約84です。三つの半分を円の三等分の位置に置きました。巻き端の帯と花びらは44コマに基づく既出の木瓜の作図を用い、裂片の大きさは28コマの図に合わせました。",
  },
  source: {
    ...SHINSEN_MONCHO, frame: 28, read: "2026-12-22", measured: true,
    place: {
      en: "right page, first row, fourth column from the right: 三ッワリうり",
      ja: "右頁、一段目、右から四列目「三ッワリうり」",
    },
  },
  build: mitsuwariMokkoFrame28Build,
});
