import { uzumiKiriBuild, oribeKiriBuild, kokumochiGosanKiriBuild, kiriBishiBuild } from "./drawn/kiri-standing.ts";
import { taikoKiriBuild } from "./drawn/taiko-kiri.ts";
import { SHINSEN_MONCHO } from "./books.ts";
import { defineCrest } from "./util.ts";

export const uzumiKiri = defineCrest({
  id: "uzumi-kiri",
  name: { en: "Buried-flower paulownia", ja: "埋み桐" },
  reading: "うずみぎり",
  romaji: "uzumi giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["うづみきり"],
  construction: { en: "Three large veined leaves fill the lower half, with three broad lobed flowers just above their round joint. Narrow cuts inside each blossom follow its ribs.", ja: "下に葉脈のある広い葉を三枚置き、丸い節のすぐ上に丸く刻んだ花を三つ並べます。それぞれの花に細い切れ目を入れて筋を表します。" },
  measured: "The three large flowers sit directly over the leaves where the ordinary paulownia has tall bud spikes. The central flower is slightly larger. The original paulownia leaf is reused.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, first row, first column from the right: うづみきり", ja: "左頁、一段目、右から一列目「うづみきり」" }, read: "2026-11-26", measured: true },
  build(c) {
    uzumiKiriBuild(c);
  },
});

export const oribeKiri = defineCrest({
  id: "oribe-kiri",
  name: { en: "Oribe paulownia", ja: "織部桐" },
  reading: "おりべぎり",
  romaji: "oribe giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["織部きり"],
  construction: { en: "Three heavily veined leaves spread under three spikes of round-lobed flowers. The middle spike has seven flowers and each side has five.", ja: "葉脈を太く抜いた葉を三枚広げ、その上に丸い裂片をもつ花穂を三本立てます。中央には花を七つ、左右には五つずつ置きます。" },
  measured: "The top flowers and the paired florets have broader rounded outlines than the common five-seven paulownia. The left spike is a little taller than the right in the paper.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, third row, second column from the right: 織部きり", ja: "左頁、三段目、右から二列目「織部きり」" }, read: "2026-11-26", measured: true },
  build(c) {
    oribeKiriBuild(c);
  },
});

export const kokumochiGosanKiri = defineCrest({
  id: "kokumochi-gosan-no-kiri",
  name: { en: "Five-three-five paulownia on a black disc", ja: "石持ち五三桐" },
  reading: "こくもちごさんのきり",
  romaji: "kokumochi gosan no kiri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }, { motif: "black-disc", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["こくもち五三きり"],
  construction: { en: "The five-three-five paulownia opens in a solid disc. The flower stalks and scalloped leaves are cut out in white, leaving the veins dark.", ja: "黒い円から五三桐を白く抜きます。花の茎と丸く刻んだ葉を白くし、葉脈を黒く残します。" },
  measured: "The paper shows the white form reaching near the round field. The centred spike bears five flowers and each side spike three. The three leaves retain their dark veins.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, second row, second column from the right: こくもち五三きり", ja: "左頁、二段目、右から二列目「こくもち五三きり」" }, read: "2026-11-26", measured: true },
  build(c) {
    kokumochiGosanKiriBuild(c);
  },
});

export const kiriBishi = defineCrest({
  id: "kiri-bishi",
  name: { en: "Paulownia lozenge", ja: "桐菱" },
  reading: "きりびし",
  romaji: "kiri bishi",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 1, arrangement: "single" }],
  families: [],
  aliases: ["桐びし"],
  construction: {
    en: "Spread two veined leaves to the sides and point the third down. Three broad clusters of flowers rise behind the joint and form the upper sides of a lozenge.",
    ja: "葉脈のある葉を左右に広げ、三枚目を下に向けます。葉の付け根の後ろに幅広い花の房を三つ立て、菱の上辺をつくります。",
  },
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, fourth row, third column from the right: 桐びし", ja: "左頁、四段目、右から三列目「桐びし」" }, read: "2026-11-27", measured: true },
  build: kiriBishiBuild,
});

export const taikoKiri = defineCrest({
  id: "taiko-kiri",
  name: { en: "Taikō paulownia", ja: "太閤桐" },
  reading: "たいこうぎり",
  romaji: "taiko giri",
  frame: "none",
  motifs: [{ motif: "paulownia", count: 3, arrangement: "upright" }],
  families: [],
  aliases: ["たいこうきり", "太閤桐"],
  construction: {
    en: "Three rounded leaves, the middle one broad and upright and the side ones narrower, turned 40 degrees out and tucked behind it with a white line between. Each leaf's outline is round two shoulders and its tip, joined by straight lines that touch them. A white line runs round the blade inside it, two round lobes over a round tip, with a white midrib and white veins that leave it and fall outward toward the tip. Above the leaves stand three spikes of oval buds, seven on the middle one and five on each side, each bud a compass oval of two end circles and two side circles, on a straight stem.",
    ja: "丸い葉を三枚置きます。中央の葉は幅広くまっすぐ立て、左右の葉は細くして外へ40度かたむけ、中央の葉の後ろに白い線をはさんで入れます。葉の輪郭は、二つの肩の円と先の円を、それらに接する直線でつないだ形です。内側の葉身には白い線をめぐらせます。葉身は先の丸い形で、上に丸い二つのふくらみがあり、白い中央の葉脈から白い葉脈を、葉先のほうへ外向きに斜めにのばします。葉の上には楕円のつぼみを並べた花穂を三本立てます。中央は七つ、左右は五つずつです。つぼみは両端の二つの円と両側の二つの円でつくるコンパスの楕円で、まっすぐな茎の先につきます。",
  },
  measured:
    "The たいこうきり of the 1892 crest book (frame 38, left page, row 2, column 4 from the right), measured as numbers only, in units of the page about the crest's centre, the crest reaching 96 above and below it. The middle leaf is 66 wide at its shoulders, its top 9 above the centre, narrowing to 54 at its round tip 96 below; the blade inside it is 42 wide at its two lobes, its top 1 below the centre, narrowing to a round tip 89 below, with seven or eight veins a side that leave the midrib and fall outward toward the tip about 44 degrees from level. The side leaves are about 42 wide and 87 long, their centres about 62 out and 22 below the centre, turned about 48 degrees (left) and 32 degrees (right) from upright, their tips out and down; their blades are about 26 wide. The middle spike rises to a bud 23 long whose top is the crest's top, with three pairs of buds about 16 long on stems leaving the stalk at about 35 degrees; the side spikes stand about 55 out, each with a bud 23 long on top and two pairs below. The book draws it in outline and not quite square: the left leaf reaches further out than the right, the pairs of buds stand at uneven distances, the veins of the two halves are staggered and the midribs are drawn double. Ours is drawn at 0.9 of these numbers, so that the side leaves' tips stay inside the layout circle, and is regular: each pair the mirror of the other, the veins paired on the midrib, seven veins a side on the middle leaf, the side leaves 62 out and 22 below the centre and each turned 40 degrees; solid, as a crest is worn, every printed line inside a leaf a white line, with a white line between each side leaf and the middle one.",
  source: { ...SHINSEN_MONCHO, frame: 38, place: { en: "left page, second row, fourth column from the right: たいこうきり (measured, and drawn with compass and ruler)", ja: "左頁、二段目、右から四列目「たいこうきり」（寸法を測り、コンパスと定規で描いたもの）" }, read: "2026-11-30", measured: true },
  build: taikoKiriBuild,
});
