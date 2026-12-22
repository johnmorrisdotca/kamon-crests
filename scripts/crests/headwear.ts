import { SHINSEN_MONCHO } from "./books.ts";
import { hoshiKabutoBuild } from "./drawn/hoshi-kabuto.ts";
import { taishoEboshiBuild } from "./drawn/taisho-eboshi.ts";
import { tateEboshiBuild } from "./drawn/tate-eboshi.ts";
import { defineCrest } from "./util.ts";

export const taishoEboshi = defineCrest({
  id: "taisho-eboshi",
  name: { en: "General's court cap", ja: "大将烏帽子" },
  reading: "たいしょうえぼし",
  romaji: "taishō eboshi",
  frame: "none",
  motifs: [{ motif: "eboshi-cap", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["大将えぼし", "taisho eboshi", "taishou eboshi", "commander's cap"],
  note: {
    en: "The folded crown leans to one side. The loops and unequal tassels follow the book's cell, drawn filled where the print is outlined.",
    ja: "折った頭は片側に傾きます。紐の輪と左右で形の違う房は紋帳の図に合わせ、輪郭だけの図を黒く塗りました。",
  },
  construction: {
    en: "The crown rises from a bowed band and folds forward into a rounded tip. The fold and its seam are separate lines of paper. Under the band, four curved cords overlap with narrow partings at the crossings and end in separately shaped tassels.",
    ja: "弓なりの帯から帽子が立ち上がり、前に折れた先が丸くなります。折り目と縫い目は白いすき間で分けます。帯の下では四本の紐が弧を描いて重なり、交わるところに細いすき間を残し、左右で形の違う房につながります。",
  },
  measured: "Frame 43 at the middle of the printed lines. The cap runs from crop x = 51 to 299 and reaches y = 13. Its bowed band runs from about crop (51, 174) to (261, 176) and is 6 pixels deep at the left, about 14 in the middle and 21 at the right. The tassels are drawn with more bumps than the print's two or three smooth puffs. The folded tip is read between crop (183, 59) and (260, 113), and the vertical seam under it is drawn 3.2 pixels wide. Nothing here repeats, so nothing was made equal: the four cord runs are as printed, 9, 8, 9 and 9 pixels wide; the white left at crossings is 2 pixels on either side. The larger left tassel ends near y = 280, and the right tassel reaches y = 135. The drawing uses 0.55 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 43, place: { en: "right page, first row, first column from the right: 大将えぼし", ja: "右頁、一段目、右から一列目「大将えぼし」" }, read: "2026-12-09", measured: true },
  build: taishoEboshiBuild,
});

export const hoshiKabuto = defineCrest({
  id: "hoshi-kabuto",
  name: { en: "Star-studded helmet", ja: "星兜" },
  reading: "ほしかぶと",
  romaji: "hoshi kabuto",
  frame: "none",
  motifs: [{ motif: "kabuto-helmet", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["ほし兜", "star helmet", "riveted helmet"],
  note: {
    en: "The rivets are the helmet's stars. The two horns and the three protective rows are made symmetric, and the rivets sit on the rib seams.",
    ja: "星は鉢の鋲です。左右の角と首を守る三段の札を左右対称にそろえ、鋲はすじの上に並べました。",
  },
  construction: {
    en: "The rounded helmet bowl has five columns of studs. Two flaring horns stand behind it and the fold at each side is left open. Three stepped rows of radial plates spread below the bowl, with gaps between their ribs. A solid apron closes the last row.",
    ja: "丸い鉢には五列の鋲を並べます。鉢の後ろに左右へ広がる二本の角を立て、両脇の折り返しは中を白く残します。鉢の下では放射状の札を三段に広げ、札の間にすき間を残します。いちばん下の段は黒い帯でふさぎます。",
  },
  measured: "Frame 19, in the native crop. The bowl rises to about crop y = 55 and its foot to y = 140. The two horn tips differ by 5 to 9 pixels and are made equal about x = 174 in the drawing, and the horn curls are reduced to 4-pixel gaps. The rivet columns lie on the seams where the print sets them inside the panels, the finial disc above the bowl is not in the print, and the apron meets at a small notch at the bottom centre. The print is an outline, and the helmet is filled with the lines left white. The bottoms of the three neck rows lie at y = 172, 204 and 239. The plate gaps have a chosen width of 4 pixels, and the rivet holes a radius of 4.1 pixels, based on the irregular printed cutouts. The curling marks on the horns are separate 4-pixel gaps. The apron reaches y = 270 and the drawing uses 0.532 page units to a pixel.",
  source: { ...SHINSEN_MONCHO, frame: 19, place: { en: "left page, third row, second column from the right: ほしかぶと", ja: "左頁、三段目、右から二列目「ほしかぶと」" }, read: "2026-12-09", measured: true },
  build: hoshiKabutoBuild,
});

export const tateEboshi = defineCrest({
  id: "tate-eboshi",
  name: { en: "Standing court cap", ja: "立烏帽子" },
  reading: "たてえぼし",
  romaji: "tate eboshi",
  frame: "none",
  motifs: [{ motif: "eboshi-cap", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["立ゑぼし", "立ち烏帽子", "tall court cap", "upright eboshi"],
  note: {
    en: "The two sides are mirror images. The print is an outline, and the cap is filled with its lines left white.",
    ja: "左右は鏡写しです。輪郭だけの図を黒く塗り、図の線を白く残しました。",
  },
  construction: {
    en: "The tall crown rises from a flared foot to a point, with a seam down its middle and a pointed fold on each shoulder. A band under a white line closes the foot. On each side a cord ends in a blade above a round loop, and runs on behind the loop to the cap.",
    ja: "広がった裾から、先のとがった高い帽子を立てます。真ん中に縫い目を一本入れ、両肩に先のとがった折り目を置きます。裾は白い線の下の帯で閉じます。左右の紐は、丸い輪の上で先が刃の形になり、輪の後ろを通って帽子につながります。",
  },
  measured: "Frame 42, in frame pixels about the seam at x = 367. Each half-width is the mean of the printed left and right sides, which differ by up to 9 pixels: the shoulder is 51.5 pixels from the seam at y = 632, the fold's outer and inner curves are 60 and 37 out at y = 677, and the foot is 87.5 out from y = 824 to 846. The apex is at y = 584 and the band's middle runs from y = 857 to 884. The loop of cord is read as a circle about (269.5, 776.5), 30.5 pixels to its outer edge and 20 to its inner, with straight tails that run in behind the cap. The cord is 11 pixels wide. The white lines are 2 units (3.1 pixels) where the printed lines are about 4.5 pixels. The scale is 0.64 page units per pixel.",
  source: { ...SHINSEN_MONCHO, frame: 42, place: { en: "left page, second row, fourth column from the right: 立ゑぼし", ja: "左頁、二段目、右から四列目「立ゑぼし」" }, read: "2026-12-22", measured: true },
  build: tateEboshiBuild,
});
